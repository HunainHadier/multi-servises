import React, { useState, useEffect } from "react";
import { setToken } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

const OtpVerifyForm = () => {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [maskedPhone, setMaskedPhone] = useState("");
    const navigate = useNavigate();
    const BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

    
    useEffect(() => {
        const phone = localStorage.getItem("phone");
        if (phone) {
            const last4 = phone.slice(-4);
            setMaskedPhone(`*******${last4}`);
        }
    }, []);

    // ✅ OTP input handle
    const handleChange = (e, index) => {
        const value = e.target.value.replace(/[^0-9]/g, ""); // only numbers
        if (!value) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (index < 5) {
            const next = document.getElementById(`otp-${index + 1}`);
            next?.focus();
        }
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
        const otpCode = otp.join("");
        const phone = localStorage.getItem("phone");

        if (!phone) {
            setMessage("Phone number missing. Please login again.");
            setLoading(false);
            return;
        }

        const res = await fetch(`${BASE_URL}/api/users/verify-otp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone, otp: otpCode }),
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "OTP verification failed");
        }

        if (data.data.role !== "admin") {
            localStorage.clear();
            setMessage("You are not authorized to access this portal.");
            setTimeout(() => navigate("/login"), 1500);
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.data));

        setToken(data.token);
        navigate("/"); 
    } catch (err) {
        setMessage(`${err.message}`);
    } finally {
        setLoading(false);
    }
};

    // ✅ Resend OTP
    const handleResend = async () => {
        setLoading(true);
        setMessage("");
        try {
            const phone = localStorage.getItem("phone");

            if (!phone) {
                setMessage("Phone number missing. Please login again.");
                setLoading(false);
                return;
            }

            const res = await fetch(`${BASE_URL}/api/users/resend-otp`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ phone }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Failed to resend OTP");
            }

            setMessage("OTP resent successfully!");
            setOtp(["", "", "", "", "", ""]);
        } catch (err) {
            setMessage(` ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <h2 className="fs-20 fw-bolder mb-4">Verify</h2>
            <h4 className="fs-13 fw-bold mb-2">
                Please enter the one-time password to verify your account.
            </h4>
            <p className="fs-12 fw-medium text-muted">
                <span>A code has been sent to</span> <strong>{maskedPhone}</strong>
            </p>

            {message && <p className="text-center mt-2">{message}</p>}

            <form onSubmit={handleSubmit} className="w-100 mt-4 pt-2">
                <div id="otp" className="inputs d-flex flex-row justify-content-center mt-2">
                    {otp.map((val, idx) => (
                        <input
                            key={idx}
                            id={`otp-${idx}`}
                            className="m-2 text-center form-control rounded"
                            type="text"
                            maxLength={1}
                            value={val}
                            onChange={(e) => handleChange(e, idx)}
                            required
                        />
                    ))}
                </div>

                <div className="mt-5">
                    <button
                        type="submit"
                        className="btn btn-lg btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Validate"}
                    </button>
                </div>

                <div className="mt-5 text-muted d-flex flex-column align-items-center">
                    <span>Didn't get the code</span>
                    <button
                        type="button"
                        onClick={handleResend}
                        className="btn btn-link p-0 inline-block"
                        disabled={loading}
                    >
                        Resend
                    </button>
                </div>
            </form>
        </>
    );
};

export default OtpVerifyForm;

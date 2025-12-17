import React, { Fragment, useEffect, useState } from 'react'
import { FiActivity, FiBell, FiChevronRight, FiDollarSign, FiLogOut, FiSettings, FiUser } from "react-icons/fi"

const activePosition = ["Active", "Always", "Bussy", "Inactive", "Disabled", "Cutomization"]
const subscriptionsList = ["Plan", "Billings", "Referrals", "Payments", "Statements", "Subscriptions"]

const ProfileModal = () => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        // ✅ Clear token & user data
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("phone");
        localStorage.clear();

        // ✅ Redirect to login
        window.location.href = "/login";
    };

    return (
        <div className="dropdown nxl-h-item">
            <a href="#" data-bs-toggle="dropdown" role="button" data-bs-auto-close="outside">
                <img src="/images/avatar/1.png" alt="user-image" className="img-fluid user-avtar me-0" />
            </a>
            <div className="dropdown-menu dropdown-menu-end nxl-h-dropdown nxl-user-dropdown">
                <div className="dropdown-header">
                    <div className="d-flex align-items-center">
                        <img src="/images/avatar/1.png" alt="user-image" className="img-fluid user-avtar" />
                        <div>
                            <h6 className="text-dark mb-0">
                                {user ? user.name : "Guest"} 
                                <span className="badge bg-soft-success text-success ms-1">
                                    {user?.role?.toUpperCase() || "USER"}
                                </span>
                            </h6>
                            <span className="fs-12 fw-medium text-muted">
                                {user?.phone || "Not logged in"}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="dropdown-divider"></div>

                <div className="dropdown">
                    <a href="#" className="dropdown-item" data-bs-toggle="dropdown">
                        <span className="hstack">
                            <i className=" me-2"><FiDollarSign /></i>
                            <span>Subscriptions</span>
                        </span>
                        <i className="ms-auto me-0"><FiChevronRight /></i>
                    </a>
                    <div className="dropdown-menu">
                        {subscriptionsList.map((item, index) => (
                            <Fragment key={index}>
                                {index === activePosition.length - 1 && <div className="dropdown-divider"></div>}
                                <a href="#" className="dropdown-item">
                                    <span className="hstack">
                                        <i className="wd-5 ht-5 bg-gray-500 rounded-circle me-3"></i>
                                        <span>{item}</span>
                                    </span>
                                </a>
                            </Fragment>
                        ))}
                    </div>
                </div>

                <div className="dropdown-divider"></div>
                <a href="#" className="dropdown-item">
                    <i ><FiUser /></i>
                    <span>Profile Details</span>
                </a>
                <a href="#" className="dropdown-item">
                    <i ><FiActivity /></i>
                    <span>Activity Feed</span>
                </a>
                <a href="#" className="dropdown-item">
                    <i ><FiDollarSign /></i>
                    <span>Billing Details</span>
                </a>
                <a href="#" className="dropdown-item">
                    <i><FiBell /></i>
                    <span>Notifications</span>
                </a>
                <a href="#" className="dropdown-item">
                    <i><FiSettings /></i>
                    <span>Account Settings</span>
                </a>

                <div className="dropdown-divider"></div>

                {/* ✅ Logout Button */}
                <button onClick={handleLogout} className="dropdown-item">
                    <i><FiLogOut /></i>
                    <span>Logout</span>
                </button>
            </div>
        </div>
    )
}

export default ProfileModal



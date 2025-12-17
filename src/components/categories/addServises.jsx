import React, { useState } from "react";
import useImageUpload from "@/hooks/useImageUpload";
import topTost from "@/utils/topTost";
import { FiCamera } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";
import { getToken } from "@/utils/auth";

const BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const ServicesForm = ({ service = null }) => {
  const { handleImageUpload, uploadedImage } = useImageUpload();
  const [name, setName] = useState(service?.name || "");
  const [price, setPrice] = useState(service?.price || "");
  const [icon, setIcon] = useState(service?.icon || "");
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Get categoryId from navigation state
  const categoryId = location.state?.categoryId;

  // ✅ Optional redirect if categoryId missing (direct URL visit)
  if (!categoryId) {
    console.warn("⚠ No categoryId found, redirecting...");
    navigate("/marketplace/categories");
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      category_id: categoryId, // ✅ Always send categoryId
      name,
      price: Number(price),
      icon: uploadedImage || icon,
    };

    const token = getToken();

    try {
      const res = await fetch(
        service?.id
          ? `${BASE_URL}/api/category/editservices/${service.id}`
          : `${BASE_URL}/api/category/addservices`,
        {
          method: service?.id ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (data.success) {
        topTost(
          service?.id
            ? "Service updated successfully!"
            : "Service added successfully!"
        );

        if (!service?.id) {
          setName("");
          setPrice("");
          setIcon("");
          handleImageUpload({ target: { files: [] } });
        }

        // ✅ Navigate back to service list WITH categoryId
        navigate("/marketplace/serviceslist", {
          state: { categoryId }, // 👈 Pass it forward
        });
      } else {
        topTost("Something went wrong!", "error");
      }
    } catch (err) {
      console.error(err);
      topTost("Server error!", "error");
    }
  };

  return (
    <div className="col-xl-12">
      <div className="card">
        <div className="card-header">
          <h5>{service?.id ? "Edit Service" : "Add Service"}</h5>
        </div>
        <div className="card-body">
          {/* Image Upload */}
          <div className="mb-3">
            <label className="form-label">Icon</label>
            <label className="wd-100 ht-100 mb-0 position-relative overflow-hidden border border-gray-2 rounded d-block">
              {uploadedImage || icon ? (
                <img
                  src={uploadedImage || icon}
                  className="img-fluid rounded h-100 w-100"
                  alt="Service Icon"
                />
              ) : null}
              <div className="position-absolute start-50 top-50 translate-middle c-pointer">
                <FiCamera size={16} />
              </div>
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageUpload}
              />
            </label>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Service Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter service name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Price</label>
              <input
                type="number"
                className="form-control"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter service price"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              {service?.id ? "Update Service" : "Add Service"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ServicesForm;

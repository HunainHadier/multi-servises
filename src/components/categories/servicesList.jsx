import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Table from "@/components/shared/table/Table";
import { getToken } from "@/utils/auth";

const BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const ServicesListPage = () => {
  const location = useLocation();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("");
  
  // Get categoryId from location state
  const categoryId = location.state?.categoryId;

  const fetchServices = async (catId) => {
    if (!catId) {
      console.error("Category ID is missing");
      setLoading(false);
      return;
    }

    try {
      const token = getToken();
      const res = await fetch(`${BASE_URL}/api/category/${catId}/services`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log("Services API RESPONSE:", data);

      if (Array.isArray(data?.data)) {
        setServices(data.data);
        // If response contains category info
        if (data.category?.name) {
          setCategoryName(data.category.name);
        }
      } else {
        setServices([]);
      }
    } catch (err) {
      console.error("Error fetching services:", err);
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (categoryId) {
      fetchServices(categoryId);
    } else {
      setLoading(false);
    }
  }, [categoryId]);

  const columns = [
    {
      accessorKey: "image",
      header: () => "Image",
      cell: (info) =>
        info.getValue() ? (
          <img
            src={info.getValue()}
            alt="service image"
            className="rounded"
            style={{ width: "40px", height: "40px", objectFit: "cover" }}
          />
        ) : (
          <span className="text-muted">No Image</span>
        ),
    },
    {
      accessorKey: "name",
      header: () => "Service Name",
      cell: (info) => <span className="fw-bold">{info.getValue()}</span>,
    },
    {
      accessorKey: "description",
      header: () => "Description",
      cell: (info) => <span>{info.getValue()}</span>,
    },
    {
      accessorKey: "price",
      header: () => "Price",
      cell: (info) => <span className="text-success fw-bold">${info.getValue()}</span>,
    },
    {
      accessorKey: "created_at",
      header: () => "Created At",
      cell: (info) =>
        info.getValue()
          ? new Date(info.getValue()).toLocaleString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : "-",
    },
  ];

  if (!categoryId) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-body text-center">
                <h5 className="text-danger">Error: Category ID is missing</h5>
                <p>Please select a category to view services.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title">
                Services {categoryName && `- ${categoryName}`}
              </h5>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="text-center">
                  <p>Loading services...</p>
                </div>
              ) : services.length > 0 ? (
                <Table data={services} columns={columns} />
              ) : (
                <div className="text-center">
                  <p className="text-muted">No services found for this category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesListPage;
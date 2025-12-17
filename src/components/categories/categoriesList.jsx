import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiAlertOctagon,
  FiArchive,
  FiClock,
  FiEdit3,
  FiMoreHorizontal,
  FiPrinter,
  FiTrash2,
  FiPlus,
  FiEye,
} from "react-icons/fi";
import Dropdown from "@/components/shared/Dropdown";
import Table from "@/components/shared/table/Table";
import { getToken } from "@/utils/auth";

const BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const PaymentTable = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      const token = getToken();
      const res = await fetch(`${BASE_URL}/api/category/getallcategory`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log("API RESPONSE:", data);

      if (Array.isArray(data?.data)) {
        setCategories(data.data);
      } else {
        setCategories([]);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const columns = [
    {
      accessorKey: "icon",
      header: () => "Icon",
      cell: (info) =>
        info.getValue() ? (
          <img
            src={info.getValue()}
            alt="category icon"
            className="rounded"
            style={{ width: "40px", height: "40px", objectFit: "cover" }}
          />
        ) : (
          <span className="text-muted">No Image</span>
        ),
    },
    {
      accessorKey: "name",
      header: () => "Category Name",
      cell: (info) => <span className="fw-bold">{info.getValue()}</span>,
    },
    {
      accessorKey: "description",
      header: () => "Description",
      cell: (info) => <span>{info.getValue()}</span>,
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
    {
      accessorKey: "actions",
      header: () => "Actions",
      cell: (info) => {
        const category = info.row.original;

        // ✅ Each row ke liye dynamic actions
        const actions = [
          {
            label: "View Services",
            icon: <FiEye />,
            onClick: () =>
              navigate("/marketplace/serviceslist", {
                state: { categoryId: category.id },
              }),
          },
          {
            label: "Edit",
            icon: <FiEdit3 />,
            onClick: () => console.log("Edit clicked", category),
          },
          {
            label: "Print",
            icon: <FiPrinter />,
            onClick: () => console.log("Print clicked", category),
          },
          {
            label: "Remind",
            icon: <FiClock />,
            onClick: () => console.log("Remind clicked", category),
          },
          { type: "divider" },
          {
            label: "Archive",
            icon: <FiArchive />,
            onClick: () => console.log("Archive clicked", category),
          },
          {
            label: "Report Spam",
            icon: <FiAlertOctagon />,
            onClick: () => console.log("Report Spam clicked", category),
          },
          { type: "divider" },
          {
            label: "Delete",
            icon: <FiTrash2 />,
            onClick: () => console.log("Delete clicked", category),
          },
        ];

        return (
          <div className="hstack gap-2 justify-content-end">
            {/* ✅ Add Service Button */}
            <button
              type="button"
              className="avatar-md bg-white border rounded-circle d-flex align-items-center justify-content-center"
              onClick={() =>
                navigate("/marketplace/addservices", {
                  state: { categoryId: category.id },
                })
              }
              title="Add Service"
            >
              <FiPlus />
            </button>

            {/* ✅ Dropdown with dynamic onClick */}
            <Dropdown
              dropdownItems={actions}
              triggerIcon={<FiMoreHorizontal />}
              triggerClass="avatar-md"
              triggerPosition={"0,21"}
            />
          </div>
        );
      },
      meta: { headerClassName: "text-end" },
    },
  ];

  return loading ? (
    <p>Loading categories...</p>
  ) : (
    <Table data={categories} columns={columns} />
  );
};

export default PaymentTable;

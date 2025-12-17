

import React, { useEffect, useState } from 'react';
import Table from '@/components/shared/table/Table';
import { FiEye, FiMoreHorizontal } from 'react-icons/fi';
import Dropdown from '@/components/shared/Dropdown';
import { Link } from 'react-router-dom';

const BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL;

const CustomersTable = () => {
    const [data, setData] = useState([]);

    // ✅ Fetch users
    const fetchUsers = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/users/getallusers`);
            const result = await res.json();
            if (result.success) {
                setData(result.data);
            }
        } catch (err) {
            console.error('Error fetching users:', err);
            toast.error('Failed to load users.');
        }
    };

    // ✅ Block/Unblock user
    const handleBlockUser = async (id) => {
        console.log("🔗 Calling block API for user:", id);

        try {
            const res = await fetch(`${BASE_URL}/api/users/block-user/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
            });

            const result = await res.json();
            console.log("📥 Block API response:", result);

            if (result.success) {
                toast.success(result.message || 'User status updated successfully');
                fetchUsers(); // Refresh table
            } else {
                toast.error(result.message || 'Failed to update user status');
            }
        } catch (err) {
            console.error('Error blocking user:', err);
            toast.error('Something went wrong while updating user status');
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const columns = [
        { accessorKey: 'id', header: 'ID' },
        { accessorKey: 'name', header: 'Name' },
        {
            accessorKey: 'phone',
            header: 'Phone',
            cell: (info) => <a href={`tel:${info.getValue()}`}>{info.getValue()}</a>
        },
        { accessorKey: 'role', header: 'Role' },
        { accessorKey: 'addresses', header: 'Address' },
        { accessorKey: 'status', header: 'Status' },
        {
            accessorKey: 'created_at',
            header: 'Created At',
            cell: (info) => new Date(info.getValue()).toLocaleDateString()
        },
        {
            accessorKey: 'actions',
            header: 'Actions',
            cell: ({ row }) => (
                <div className="hstack gap-2 justify-content-end">
                    <Link to={`/customers/view/${row.original.id}`} className="avatar-text avatar-md">
                        <FiEye />
                    </Link>

                    {/* ✅ Safe Dropdown with proper onClick function */}
                    <Dropdown
                        dropdownItems={[
                            {
                                label: row.original.status === 'active' ? 'Block' : 'Unblock',
                                onClick: () => {
                                    console.log("🖱 Clicked block/unblock for:", row.original.id);
                                    handleBlockUser(row.original.id);
                                }
                            }
                        ]}
                        triggerClass="avatar-md"
                        triggerPosition="0,21"
                        triggerIcon={<FiMoreHorizontal />}
                    />
                </div>
            )
        }
    ];

    return <Table data={data} columns={columns} />;
};

export default CustomersTable;

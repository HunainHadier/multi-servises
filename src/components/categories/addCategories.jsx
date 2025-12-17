import React, { useState } from 'react';
import useImageUpload from '@/hooks/useImageUpload';
import topTost from '@/utils/topTost';
import { FiCamera } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

import { getToken } from '@/utils/auth';

const BASE_URL = import.meta.env.VITE_BACKEND_API_BASE_URL; // <-- Base URL from env

const CategoryForm = ({ category = null }) => {
    const { handleImageUpload, uploadedImage } = useImageUpload();
    const [name, setName] = useState(category?.name || '');
    const [description, setDescription] = useState(category?.description || '');
    const [icon, setIcon] = useState(category?.icon || '');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            name,
            description,
            icon: uploadedImage || icon
        };

        const token = getToken();

        try {
            const res = await fetch(
                category?.id
                    ? `${BASE_URL}/api/categories/${category.id}`
                    : `${BASE_URL}/api/category/addcategories`,
                {
                    method: category?.id ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(payload),
                }
            );

            const data = await res.json();

            if (data.success) {
                topTost(category?.id ? 'Category updated successfully!' : 'Category added successfully!');

                // Reset form only for new category (not edit)
                if (!category?.id) {
                    setName('');
                    setDescription('');
                    setIcon('');
                    handleImageUpload({ target: { files: [] } }); // Reset uploadedImage
                }
                navigate('/marketplace/categories');
            } else {
                topTost('Something went wrong!', 'error');
            }
        } catch (err) {
            console.error(err);
            topTost('Server error!', 'error');
        }
    };


    return (
        <div className="col-xl-12">
            <div className="card">
                <div className="card-header">
                    <h5>{category?.id ? 'Edit Category' : 'Add Category'}</h5>
                </div>
                <div className="card-body">
                    <div className="mb-3">
                        <label className="form-label">Icon</label>
                        <label className="wd-100 ht-100 mb-0 position-relative overflow-hidden border border-gray-2 rounded d-block">
                            {uploadedImage || icon ? (
                                <img
                                    src={uploadedImage || icon}
                                    className="img-fluid rounded h-100 w-100"
                                    alt="Icon"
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
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Category Name</label>
                            <input
                                type="text"
                                className="form-control"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter category name"
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea
                                className="form-control"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Enter description"
                                rows={4}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            {category?.id ? 'Update Category' : 'Add Category'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CategoryForm;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddProduct = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        selling_price: "",
        quantity: "",
        category: "ELECTRONICS",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(true); // modal state

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/products/",
                formData,
                { headers: { "Content-Type": "application/json" } }
            );

            setSuccess("✅ Product has been added successfully!");

            // Reset form
            setFormData({
                name: "",
                description: "",
                price: "",
                selling_price: "",
                quantity: "",
                category: "ELECTRONICS",
            });

            // Navigate after 2 seconds and close modal
            setTimeout(() => {
                setIsModalOpen(false);
                navigate("/add-product"); // fully unmounts modal
            }, 1000);
        } catch (err) {
            setError(
                err.response?.data?.detail || "Something went wrong. Check API."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: "",
            description: "",
            price: "",
            selling_price: "",
            quantity: "",
            category: "ELECTRONICS",
        });
        setError("");
        setSuccess("");
        setIsModalOpen(false); // close modal
        navigate("/sales"); // navigate to homepage
    };

    const handleClose = () => {
        setError("");
        setSuccess("");
        setIsModalOpen(false); // close modal
        navigate("/sales"); // navigate to homepage
    };

    return isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white w-full max-w-3xl p-6 rounded-lg shadow-lg overflow-auto">
                <h2 className="text-2xl font-bold mb-4 text-indigo-600 text-center">
                    Add New Product
                </h2>

                {error && <p className="mb-3 text-red-600 text-sm font-medium">{error}</p>}
                {success && <p className="mb-3 text-green-600 text-sm font-medium">{success}</p>}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Product Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter product name"
                            required
                        />
                    </div>

                    {/* Cost Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Cost Price (₦)
                        </label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter cost price"
                            required
                        />
                    </div>

                    {/* Selling Price */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Selling Price (₦)
                        </label>
                        <input
                            type="number"
                            name="selling_price"
                            value={formData.selling_price}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter selling price"
                            required
                        />
                    </div>

                    {/* Quantity */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Quantity
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter quantity"
                            required
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Category
                        </label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="ELECTRONICS">Electronics</option>
                            <option value="FRUIT">Fruit</option>
                            <option value="DRINKS">Drinks</option>
                            <option value="GRAIN">Grain</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            placeholder="Enter product description"
                            required
                        ></textarea>
                    </div>

                    {/* Buttons */}
                    <div className="md:col-span-2 flex justify-between gap-3 mt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                            {loading ? "Submitting..." : "Add Product"}
                        </button>

                        <button
                            type="button"
                            onClick={handleCancel}
                            className="flex-1 bg-gray-400 text-white font-medium py-2 px-4 rounded-lg hover:bg-gray-500 transition"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleClose}
                            className="flex-1 bg-red-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-red-600 transition"
                        >
                            Close
                        </button>
                    </div>
                </form>
            </div>
        </div>
    ) : null;
};

export default AddProduct;

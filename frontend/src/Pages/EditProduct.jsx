import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditProduct = () => {
    const { slug } = useParams(); // get slug from URL
    const navigate = useNavigate();
    const [formData, setFormData] = useState(null); // initially null
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch product details using slug
    useEffect(() => {
        setLoading(true);
        axios.get(`http://127.0.0.1:8000/products/${slug}`)
            .then(res => {
                setFormData({
                    name: res.data.name || "",
                    description: res.data.description || "",
                    price: res.data.price || "",
                    selling_price: res.data.selling_price || "", // ✅ added
                    quantity: res.data.quantity || "",
                    category: res.data.category || "ELECTRONICS",
                });
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching product:", err);
                setError("Failed to load product. Please check the slug or backend.");
                setLoading(false);
            });
    }, [slug]);

    if (loading) return <p className="text-center mt-10">Loading product data...</p>;
    if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation: price, selling_price and quantity must be positive
        if (formData.price <= 0 || formData.selling_price <= 0 || formData.quantity < 0) {
            alert("Price and selling price must be positive and quantity cannot be negative.");
            return;
        }

        axios.put(`http://127.0.0.1:8000/products/${slug}`, {
            name: formData.name,
            description: formData.description,
            price: formData.price,
            selling_price: formData.selling_price, // ✅ added
            quantity: formData.quantity,
            category: formData.category,
        })
            .then(() => navigate("/"))
            .catch(err => {
                console.error("Error updating product:", err);
                alert("Failed to update product. Try again.");
            });
    };

    return (
        <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
            <h2 className="text-2xl font-bold mb-4 text-indigo-600">Edit Product</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Product Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                    />
                </div>

                {/* Price */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₦)</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                        min="1"
                    />
                </div>

                {/* Selling Price */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Selling Price (₦)</label>
                    <input
                        type="number"
                        name="selling_price"
                        value={formData.selling_price}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                        min="1"
                    />
                </div>

                {/* Quantity */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                    <input
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                        min="0"
                    />
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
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
                        <option value="CLOTHING">Clothing</option>
                        <option value="ACCESSORIES">Accessories</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
                >
                    Update Product
                </button>
            </form>
        </div>
    );
};

export default EditProduct;

import React, { useState } from "react";

const Filter = ({ onFilterChange }) => {
    const [category, setCategory] = useState("");

    const handleChange = (e) => {
        const value = e.target.value;
        setCategory(value);
        onFilterChange(value); // Pass category to parent
    };

    return (
        <div className="flex justify-center items-center mt-6">
            <select
                value={category}
                onChange={handleChange}
                className="w-[500px] px-4 py-2 rounded-lg border border-gray-300 shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-indigo-500 
                   text-gray-700 hover:border-indigo-400 transition"
            >
                <option value="">All Products</option>
                <option value="Electronics">Electronics</option>
                <option value="Grain Food">Grain Food</option>
                <option value="Drinks">Drinks</option>
                <option value="Fruits">Fruits</option>
                <option value="Clothing">Clothing</option>
                <option value="Others">Others</option>
            </select>
        </div>
    );
};

export default Filter;

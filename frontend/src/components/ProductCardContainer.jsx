import React, { useState } from "react";
import ProductCard from "./ProductCard";
import Filter from "./Filter";
import AddProduct from "../Pages/AddProduct";
//import AddProduct from "./AddProduct";

const ProductCardContainer = ({ products }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const itemsPerPage = 10;

    // Filter by category
    const categoryFiltered = selectedCategory
        ? products.filter(
            (product) =>
                product.category.toLowerCase() ===
                selectedCategory.toLowerCase()
        )
        : products;

    // Filter by search term
    const filteredProducts = categoryFiltered.filter(
        (product) =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    // Grand Total
    const grandTotal = filteredProducts.reduce(
        (sum, product) => sum + Number(product.total_value || 0),
        0
    );

    return (
        <div className="p-4 overflow-x-hidden w-full text-sm mt-9">
            {/* Heading + Add Product Button */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">My Products</h2>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
                >
                    + Add Product
                </button>
            </div>

            {/* Search + Filter */}
            <div className="mb-3 flex flex-col md:flex-row justify-between items-center gap-3">
                <Filter
                    onFilterChange={(value) => {
                        setSelectedCategory(value);
                        setCurrentPage(1);
                    }}
                />
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="border border-gray-300 rounded px-3 py-1 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                />
            </div>

            {/* Product Table */}
            {currentProducts.length > 0 ? (
                <div className="mt-4 w-full overflow-x-hidden">
                    <table className="w-full border-collapse border border-gray-200 text-xs">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="px-2 py-1 text-left">S/N</th>
                                <th className="px-2 py-1 text-left">Name</th>
                                <th className="px-2 py-1 text-left">Category</th>
                                <th className="px-2 py-1 text-left">Cost/Price</th>
                                <th className="px-2 py-1 text-left">Selling/Price</th>
                                <th className="px-2 py-1 text-left">Quantity</th>
                                <th className="px-2 py-1 text-left">Total</th>
                                <th className="px-2 py-1 text-left">Add up </th>
                                <th className="px-2 py-1 text-left">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentProducts.map((product, index) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    index={indexOfFirstItem + index + 1}
                                />
                            ))}
                            <tr className="bg-gray-100 font-semibold">
                                <td colSpan="5" className="px-2 py-1 text-right">
                                    Grand Total:
                                </td>
                                <td className="px-2 py-1">
                                    ₦{Number(grandTotal).toLocaleString()}
                                </td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            ) : (
                <p className="text-gray-500 text-center mt-3 text-sm">
                    No products available.
                </p>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-between items-center mt-3 text-sm">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        className="px-2 py-1 border rounded disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <span className="px-2 py-1">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        className="px-2 py-1 border rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}

            {/* Add Product Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-lg relative">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                        >
                            ✕
                        </button>
                        < AddProduct/> {/* YouAr form */}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductCardContainer;

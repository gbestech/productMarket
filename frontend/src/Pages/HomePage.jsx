import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import ProductCardContainer from "../components/ProductCardContainer";
import Sidebar from "../components/Sidebar";

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const location = useLocation();

    const fetchProducts = () => {
        axios
            .get("http://127.0.0.1:8000/products/")
            .then((res) => setProducts(res.data))
            .catch((err) => console.error("Error fetching products:", err));
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="flex">
            {/* Sidebar fixed to the left */}
            <aside className="w-64 fixed top-0 left-0 h-full bg-white shadow-md">
                <Sidebar />
            </aside>

            {/* Main content pushed to the right */}
            <main className="flex-1 ml-60 p-6 bg-gray-50 min-h-screen">
                <ProductCardContainer products={products} />
            </main>
        </div>
    );
};

export default HomePage;

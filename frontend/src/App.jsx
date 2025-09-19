import React, { useEffect, useState } from "react";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import HomePage from "./Pages/HomePage";
import AddProduct from "./Pages/AddProduct";
import ProductDetail from "./Pages/ProductDetail";
import EditProduct from "./Pages/EditProduct";
import axios from "axios";
import SalesPage from "./Pages/SalesPage";
import Report from "./Pages/Report";
import Calendar from "./Pages/Calender";
import Calender from "./Pages/Calender";
import User from "./Pages/User";
import Settings from "./Pages/Settings";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import TopUpItem from "./Pages/TopUpItem";

const App = () => {
  const [products, setProducts] = useState([]); // ✅ fixed typo


  // Fetch products from backend
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/products/")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, []);

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<MainLayout />}>
       
        <Route index element={<HomePage products={products} />} /> {/* ✅ pass products */}
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/sales" element={<SalesPage />} />
        <Route path="/users" element={<User />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/reports" element={<Report />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/calendar" element={<Calender />} />

        <Route path="/edit-product/:slug" element={<EditProduct />} />

        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/addToExisting/:slug" element={<TopUpItem />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;

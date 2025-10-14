import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/NavBar/Navbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = lazy(() => import("./Pages/Home"));
const Signup = lazy(() => import("./Pages/Signup"));
const Login = lazy(() => import("./Pages/Login"));
const Logout = lazy(() => import("./Pages/Logout"));
const Admin_addProduct = lazy(() => import("./Pages/Admin_addProduct"));
const Product = lazy(() => import("./Pages/Product"));
const Clothing = lazy(() => import("./Pages/Clothing"));
const Footwear = lazy(() => import("./Pages/Footwear"));
const Accessories = lazy(() => import("./Pages/Accessories"));
const Cart = lazy(() => import("./Pages/Cart.jsx"));
const Orders = lazy(() => import("./Pages/Orders.jsx"));

function App() {
  return (
    <div>
      <Navbar />

      <Suspense fallback={<div className="text-center mt-5">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/add-product" element={<Admin_addProduct />} />
          <Route path="/Product" element={<Product />} />
          <Route path="/clothing" element={<Clothing />} />
          <Route path="/footwear" element={<Footwear />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/Orders" element={<Orders />} />
        </Routes>
        <ToastContainer />
      </Suspense>
    </div>
  );
}

export default App;

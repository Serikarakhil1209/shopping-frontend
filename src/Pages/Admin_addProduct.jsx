import React, { useState, useEffect } from "react";
import { addProduct } from "../redux/Prdoucts/action";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Admin_addProduct() {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.adddProduct);
  const [formData, setFormData] = useState({
    product_name: "",
    product: "",
    product_category: "",
    price: "",
    size: [],
    description: "",
    images: [],
  });

 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSizeChange = (e) => {
    const selectedSizes = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    setFormData({ ...formData, size: selectedSizes });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, images: e.target.files });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "images") {
        for (let i = 0; i < formData.images.length; i++) {
          data.append("images", formData.images[i]);
        }
      } else if (key === "size") {
        formData.size.forEach((s) => data.append("size", s));
      } else {
        data.append(key, formData[key]);
      }
    });
    dispatch(addProduct(data));
  };

  
  useEffect(() => {
    if (success) {
      toast.success("✅ Product added successfully!");
      
    }
    if (error) {
      toast.error("❌ Failed to add product!");
    }
  }, [success, error]);

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="max-w-3xl mx-auto bg-white p-8 shadow-lg rounded-xl">
        <h1 className="text-2xl font-bold text-center mb-8">➕ Add Product</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <input
            type="text"
            name="product_name"
            placeholder="Product Name"
            value={formData.product_name}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          />
          <input
            type="text"
            name="product"
            placeholder="Product"
            value={formData.product}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          />

          <select
            name="product_category"
            value={formData.product_category}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          >
            <option value="">Select Category</option>
            <option value="Clothing">Clothing</option>
            <option value="Footwear">Footwear</option>
            <option value="Accessories">Accessories</option>
          </select>

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            required
          />

          <label className="font-medium">Select Sizes</label>
          <select
            multiple
            value={formData.size}
            onChange={handleSizeChange}
            className="border p-3 rounded-lg w-full h-32"
          >
            <option value="XL">XL</option>
            <option value="XXL">XXL</option>
            <option value="L">L</option>
            <option value="M">M</option>
            <option value="10">10</option>
            <option value="9">9</option>
            <option value="8">8</option>
            <option value="7">7</option>
          </select>

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="border p-3 rounded-lg w-full"
            rows="4"
            required
          ></textarea>

          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="border p-3 rounded-lg w-full"
          />

          <button
            type="submit"
            disabled={loading}
            className={`${
              loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            } text-white py-3 rounded-lg transition mt-4`}
          >
            {loading ? "⏳ Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Admin_addProduct;

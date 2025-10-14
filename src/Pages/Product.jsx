import React, { useState,useEffect} from "react";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";

const API_URL = import.meta.env.VITE_API_URL;

function Product() {
  const { Product } = useSelector((state) => state.adddProduct);
  const { isloggedin } = useSelector((state) => state.auth);

  const [mainImage, setMainImage] = useState(Product?.images?.[0] || null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState({
    quantity: 1,
    size: Array.isArray(Product?.size) ? Product.size[0] : "",
    product_id: Product?._id,
  });

  useEffect(() => {
  if (Product?._id) {
    setProductData({
      quantity: 1,
      size: Array.isArray(Product.size) ? Product.size[0] : "",
      product_id: Product._id,
    });
  }
}, [Product]);

  const data = JSON.parse(localStorage.getItem("user"));

  if (!Product) {
    return <p className="text-center mt-20 text-gray-600">Loading product...</p>;
  }

  const addProductToCart = async (cartData) => {
    if (!isloggedin) {
      toast.error("You have to login!", { position: "top-center" });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API_URL}/user/add`, cartData, {
        headers: {
          Authorization: `Bearer ${data?.user?.token}`,
        },
      });
      toast.success("Product added to cart!", {
        position: "top-center",
        autoClose: 2000,
      });
      console.log("Cart Response:", res.data);
    } catch (error) {
      console.error(error?.response?.data?.message);
      toast.error(  "Failed to add product.", {
        position: "top-center",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addProductToCart(productData);
    setShowForm(false);
  };

  const availableSizes = [
    "XL",
    "L",
    "M",
    "10",
    "11",
    "9",
    "8",
    "40",
    "38",
    "42",
    "44",
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 mt-24">
      <ToastContainer />
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col items-center">
          {mainImage && (
            <img
              src={mainImage}
              alt={Product.product_name}
              className="w-full h-80 object-cover rounded-lg transition-all duration-300"
            />
          )}
          <div className="flex gap-4 mt-4 flex-wrap justify-center">
            {Product.images?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${Product.product_name}-${idx}`}
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 object-cover rounded-lg border cursor-pointer transition 
                  ${mainImage === img ? "border-black scale-105" : "border-gray-300 hover:scale-105"}`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center p-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{Product.product_name}</h1>
          <p className="text-gray-600 mb-2">{Product.product_category}</p>
          <p className="text-gray-800 mb-4">{Product.description}</p>
          <p className="text-xl font-semibold text-green-600 mb-4">₹{Product.price}</p>

          <button
            onClick={() => setShowForm((prev) => !prev)}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition mb-4"
          >
            Customize & Add
          </button>

          {showForm && (
            <div className="mt-2 p-4 border rounded-lg shadow bg-gray-50">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="number"
                  value={productData.quantity}
                  min="1"
                  placeholder="Quantity"
                  onChange={(e) =>
                    setProductData({ ...productData, quantity: e.target.value })
                  }
                  required
                  className="border p-2 rounded"
                />
                <select
                  value={productData.size}
                  onChange={(e) =>
                    setProductData({ ...productData, size: e.target.value })
                  }
                  required
                  className="border p-2 rounded"
                >
                  <option value="">Select Size</option>
                  {availableSizes.map((size, idx) => (
                    <option key={idx} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
                >
                  {loading ? "Adding..." : "Add Product"}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Product;

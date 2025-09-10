import React, { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function Product() {
  const { Product } = useSelector((state) => state.adddProduct);
  const { isloggedin } = useSelector((state) => state.auth);

  const [mainImage, setMainImage] = useState(Product?.images?.[0] || null);
  const [productData, setProductData] = useState({
    quantity: "",
    size: "",
    product_id: Product?._id,
  });

  const [showForm, setShowForm] = useState(false);
  const data = JSON.parse(localStorage.getItem("user"));

  if (!Product) {
    return <p className="text-center mt-10 text-gray-600">Loading product...bhai</p>;
  }

  const handleSubmit = async (e) => {
    console.log("enteer")
    e.preventDefault();
    console.log(productData, "bnkjds")
    try {
      const res = await axios.post(`${API_URL}/user/add`, productData, {
        headers: {
          Authorization: `Bearer ${data?.user?.token}`,
        },
      });
      console.log("what ",res);
      toast.success("Product added to cart!",{
        position: "top-center",
        autoClose: 3000,
      });
      setShowForm(false);
 
    } catch (error) {
      console.error(error);
      toast.error("Failed to add product.");
    }
  };

  const handleAddToCart = () => {
    console.log("first")
    if (isloggedin) {
      console.log("secound")
      setShowForm(true);
    } else {
      console.log("third")
      toast.error("You have to Login", {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 mt-20">
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6">
        
       
        <div className="flex flex-col items-center">
          {mainImage && (
            <img
              src={mainImage}
              alt={Product.product_name}
              className="w-full h-80 object-cover rounded-lg transition-all duration-300"
            />
          )}

          <div className="flex gap-4 mt-4">
            {Product.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${Product.product_name}-${index}`}
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 object-cover rounded-lg border cursor-pointer transition 
                  ${mainImage === img ? "border-black scale-105" : "border-gray-300 hover:scale-105"}`}
              />
            ))}
          </div>
        </div>

      
        <div className="flex flex-col justify-center p-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{Product.product_name}</h1>
          <p className="text-gray-600 mb-2">{Product.product_category}</p>
          <p className="text-gray-800 mb-4">{Product.description}</p>

          <p className="text-xl font-semibold text-green-600 mb-4">₹{Product.price}</p>

          <div className="mb-4">
            <h3 className="font-semibold">Available Sizes:</h3>
            <div className="flex gap-2 mt-2">
              {Product.size?.map((s, i) => (
                <span
                  key={i}
                  className="px-3 py-1 border rounded-lg bg-gray-100 hover:bg-gray-200 cursor-pointer"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <button
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

          
          {showForm && (
            <div className="mt-6 p-4 border rounded-lg shadow bg-gray-50">
              <form onSubmit={handleSubmit}>
                <input
                  type="number"
                  value={productData.quantity}
                  placeholder="Quantity"
                  onChange={(e) =>
                    setProductData({ ...productData, quantity: e.target.value })
                  }
                  required
                  className="border p-2 mr-2 rounded"
                />
                {/* <input
                  type="text"
                  value={productData.size}
                  placeholder="Size"
                  onChange={(e) =>
                    setProductData({ ...productData, size: e.target.value })
                  }
                  required
                  className="border p-2 mr-2 rounded"
                /> */}
<select
  value={productData.size}
  onChange={(e) => setProductData({ ...productData, size: e.target.value })}
  required
  className="border p-2 mr-2 rounded"
>
  <option value="">Select Size</option>
  <option value="XL">XL</option>
  <option value="L">L</option>
  <option value="M">M</option>
  <option value="10">10</option>
  <option value="11">11</option>
  <option value="9">9</option>
  <option value="8">8</option>
   <option value="40">40</option>
   <option value="38">38</option>
  <option value="42">42</option>
  <option value="44">44</option>
</select>

                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Submit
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

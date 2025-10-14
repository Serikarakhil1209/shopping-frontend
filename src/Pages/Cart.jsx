import axios from "axios";
import React, { useEffect, useState, useCallback } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;

function Cart() {
  const { isloggedin } = useSelector((state) => state.auth);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    paymentmode: "UPI",
    upi_id: "",
    address: {
      fullname: "",
      mobile: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
    },
  });

  const getCartProducts = useCallback(async () => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (!data?.user?.token) return;

    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/user/getProducts`, {
        headers: {
          Authorization: `Bearer ${data.user.token}`,
        },
      });

      if (Array.isArray(res.data)) {
        setProducts(res.data);
      } else if (res.data && Array.isArray(res.data.products)) {
        setProducts(res.data.products);
      } else {
        setProducts([]);
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch cart items");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isloggedin) {
      getCartProducts();
    }
  }, [isloggedin, getCartProducts]);


  const handleRemove = async (id) => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (!data?.user?.token) return;

    try {
      await axios.delete(`${API_URL}/user/remove/${id}`, {
        headers: {
          Authorization: `Bearer ${data.user.token}`,
        },
      })

      setProducts((prev) => prev.filter((item) => item.product_id?._id !== id));
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error(error.message || "Failed to remove item");
    }
  };

  const handleOrder = () => {
    setOpen(!open);
  };


  const handleConfirm = async () => {
    const data = JSON.parse(localStorage.getItem("user"));
    if (!data?.user?.token) return;

    try {
      const res = await axios.post(`${API_URL}/order/user/post`, form, {
        headers: {
          Authorization: `Bearer ${data.user.token}`,
        },
      });

      toast.success(res.data.message || "Order placed successfully!");
      setOpen(false);
      console.log(res.data)
      getCartProducts()
    } catch (error) {
      toast.error( "Failed to place order");
      console.log(error)
    }
  };


  if (open) {
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center px-4">
        <form
          className="bg-white text-black p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <h2 className="text-2xl font-bold text-center mb-4">Place Your Order</h2>

          <label className="block">
            Payment Mode:
            <select
              name="paymentmode"
              value={form.paymentmode}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, paymentmode: e.target.value }))
              }
              className="w-full mt-2 p-2 border rounded"
            >
              <option value="UPI">UPI</option>
              <option value="COD">Cash on Delivery</option>
            </select>
          </label>

          {form.paymentmode === "UPI" && (
            <label className="block">
              UPI ID:
              <input
                type="text"
                value={form.upi_id}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, upi_id: e.target.value }))
                }
                className="w-full mt-2 p-2 border rounded"
                placeholder="example@upi"
              />
            </label>
          )}

          <h3 className="text-lg font-semibold mt-4">Shipping Address</h3>

          {Object.keys(form.address).map((key) => (
            <input
              key={key}
              type="text"
              value={form.address[key]}
              placeholder={key.toUpperCase()}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  address: { ...prev.address, [key]: e.target.value },
                }))
              }
              className="w-full mt-2 p-2 border rounded"
            />
          ))}

          <button
            type="submit"
            className="w-full mt-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            onClick={handleConfirm}
          >
            Confirm Order
          </button>

          <button
            onClick={() => setOpen(false)}
            type="button"
            className="w-full mt-2 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition"
          >
            Cancel
          </button>
        </form>
      </div>
    );
  }

  
  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-start px-4 pt-28 pb-10">
      {!isloggedin ? (
        <h1 className="text-2xl font-semibold text-red-500">Please Login</h1>
      ) : (
        <div className="w-full max-w-4xl">
          <h2 className="text-4xl font-extrabold mb-8 text-center">
            🛒 Your Cart
          </h2>

          {loading ? (
            <p className="text-center text-gray-400">Loading...</p>
          ) : Array.isArray(products) && products.length > 0 ? (
            <div className="space-y-6">
              {products.map((item) => (
                <div
                  key={item._id}
                  className="bg-white text-black rounded-xl shadow-md p-4 flex flex-col md:flex-row items-center gap-6 hover:shadow-lg transition"
                >
                  <div className="w-full md:w-1/3">
                    <img
                      src={item.product_id?.images?.[0]}
                      alt={item.product_id?.product_name}
                      className="rounded-lg object-cover w-full h-48 md:h-40"
                    />
                  </div>

                  <div className="flex-1 space-y-3">
                    <h3 className="text-xl font-semibold">
                      {item.product_id?.product_name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {item.product_id?.description}
                    </p>

                    <div className="flex justify-between items-center mt-2">
                      <span className="text-lg font-bold text-black">
                        ₹{item.product_id?.price}
                      </span>
                      <span className="text-sm text-gray-700">
                        Quantity: {item.quantity}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500">
                      Category: {item.product_id?.product_category} | Size:{" "}
                      {item.size}
                    </p>

                    <div className="flex gap-3 mt-3">
                      <button
                        onClick={() => handleRemove(item.product_id?._id)}
                        className="px-4 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-800 transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex justify-center mt-8">
                <button
                  onClick={handleOrder}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition text-lg font-semibold"
                >
                  Order Now
                </button>
              </div>
            </div>
          ) : (
            <p className="text-center text-gray-500 text-lg">
              😕 Your cart is empty
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Cart;

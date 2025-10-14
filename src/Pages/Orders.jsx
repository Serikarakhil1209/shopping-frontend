import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const data = JSON.parse(localStorage.getItem("user"));

  // ✅ Fetch all orders
  useEffect(() => {
    Get_Products();
  }, []);

  async function Get_Products() {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/order/user/get`, {
        headers: {
          Authorization: `Bearer ${data.user.token}`,
        },
      });
      setOrders(res.data.orders || []);
    } catch (error) {
      console.log(error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }

  // ✅ Remove order function
  async function handleRemove(orderId) {
    try {
      await axios.delete(`${API_URL}/order/delete/${orderId}`, {
        headers: {
          Authorization: `Bearer ${data.user.token}`,
        },
      });
      setOrders((prev) => prev.filter((order) => order._id !== orderId));
      alert("Order removed successfully!");
    } catch (err) {
      console.log(err);
      alert("Failed to remove order");
    }
  }

  if (loading) {
    return <div className="text-center mt-10 text-xl">Loading...</div>;
  }

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Your Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border rounded-xl p-4 shadow-md bg-gray-50"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">
                  Order ID: {order._id}
                </h3>
                <button
                  onClick={() => handleRemove(order._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                >
                  Remove
                </button>
              </div>

              <p>
                <strong>Name:</strong> {order.fullname}
              </p>
              <p>
                <strong>Mobile:</strong> {order.mobile}
              </p>
              <p>
                <strong>Address:</strong> {order.street}, {order.city},{" "}
                {order.state}
              </p>
              <p>
                <strong>Payment Mode:</strong> {order.paymentmode}
              </p>
              <p>
                <strong>Payment Status:</strong> {order.paymentstatus}
              </p>
              <p>
                <strong>Status:</strong> {order.status}
              </p>
              <p>
                <strong>Total Amount:</strong> ₹{order.total_amount}
              </p>
              <p>
                <strong>Created At:</strong>{" "}
                {new Date(order.createdAt).toLocaleString()}
              </p>

              {/* ✅ Products Section */}
              {order.products && order.products.length > 0 ? (
                <div className="mt-3">
                  <h4 className="font-semibold">Products:</h4>
                  <ul className="list-disc pl-5">
                    {order.products.map((prod) => (
                      <li key={prod._id}>
                        Product ID: {prod.product_id} | Quantity:{" "}
                        {prod.quantity} | Price: ₹{prod.price}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-gray-500 mt-2">No products in this order.</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;

import React, { useEffect, useState } from "react";
import axios from "axios";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";
import { useSelector, useDispatch } from "react-redux";
import { viewdetails } from "../redux/Prdoucts/action";
import { useNavigate } from "react-router-dom";
import { Products } from "../redux/Prdoucts/action";

const API_URL = import.meta.env.VITE_API_URL;

function Home() {

  const navigate = useNavigate()
  const dispatch = useDispatch();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const {ALLProducts} = useSelector((state)=>state.adddProduct)
  

  

  useEffect(() => {
    async function fetchingData() {
      try {
        const res = await axios.get(`${API_URL}/Products`);
        setProducts(res.data);
        dispatch(Products(res.data));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchingData();
  }, [dispatch]);

  const handleViewDetails = (item) => {
    dispatch(viewdetails(item));
    navigate("/Product")  
  };

  return (
    <div className="bg-black min-h-screen text-white p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Products</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {(loading ? Array.from(new Array(8)) : products).map((item, index) => (
          <div
            key={item?._id || index}
            className="bg-white text-black p-4 rounded-2xl shadow-lg flex flex-col items-center"
          >
            {loading ? (
              <Skeleton variant="rectangular" width="100%" height={160} />
            ) : (
              <img
                src={item.images[0]}
                alt={item.product_name}
                className="h-40 w-full object-cover rounded-xl mb-4"
              />
            )}

            <Box sx={{ width: "100%", mt: 1 }}>
              {loading ? (
                <>
                  <Skeleton />
                  <Skeleton width="60%" />
                </>
              ) : (
                <>
                  <h2 className="text-lg font-semibold">{item.product_name}</h2>
                  <p className="text-sm text-gray-700 mb-2">
                    {item.product_category}
                  </p>
                  <p className="font-bold mb-4">₹{item.price}</p>

                  <button
                    onClick={() => handleViewDetails(item)}  
                    className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                  >
                    View Detail
                  </button>
                </>
              )}
            </Box>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;

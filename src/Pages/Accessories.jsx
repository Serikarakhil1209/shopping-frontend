
// function Accessories() {
//   return (
//     <div>Accessories</div>
//   )
// }

// export default Accessories

import { useSelector, useDispatch } from "react-redux";
import { viewdetails } from "../redux/Prdoucts/action";
import { useNavigate } from "react-router-dom";
import { useState , useEffect } from "react";

function Accessories() {
      const dispatch = useDispatch();
  const navigate = useNavigate();

 
  const { ALLProducts } = useSelector((state) => state.adddProduct);

  const [data, setData] = useState([]);

 
  useEffect(() => {
    if (ALLProducts?.length > 0) {
      const res = ALLProducts.filter(
        (item) => item.product_category === "Accessories"
      );
      setData(res);
    }
  }, [ALLProducts]);

  
  const handleViewDetails = (item) => {
    dispatch(viewdetails(item));
    navigate("/product");
  };

  return (
      <div className="bg-black min-h-screen text-white p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Clothing</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {data.map((item) => (
          <div
            key={item._id}
            className="bg-white text-black p-4 rounded-2xl shadow-lg flex flex-col items-center"
          >
            <img
              src={item.images[0]}
              alt={item.product_name}
              className="h-40 w-full object-cover rounded-xl mb-4"
            />

            <div className="w-full">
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
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Accessories
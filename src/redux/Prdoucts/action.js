import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const API_URL = import.meta.env.VITE_API_URL;

export const addProduct = (formData) => async (dispatch) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token || user?.user?.token; 

    console.log("🔑 Token:", token);

    const res = await axios.post(`${API_URL}/admin/post/product`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });


    console.log("✅ Product added:", res.data);

    dispatch({
      type: "PRODUCT_ADDED",
      payload: res.data,
    });

    if(res.data){
      toast.success("Product added successfully!", { position: "top-center" });
    }

    
  } catch (error) {
    console.error(
      "❌ Error while adding product:",
      error.response?.data || error.message
    );

    dispatch({
      type: "PRODUCT_ADD_FAILED",
      payload: error.response?.data?.message || error.message,
    });

    toast.error("faild to add Product", { position: "top-center" })
  }
};


export const viewdetails = (item) => async(dispatch)=>{
try {
const res = await axios.get(`${API_URL}/Products/Product/${item._id}`)
dispatch({
  type:"Product",
  payload:res.data
})
console.log("from action single Product",res.data)
} catch (error) {
  dispatch({
    type:"Fail_to_view",
    payload:error.response?.data?.message || error.message,
  })
}
}


export const Products = (data)=>async(dispatch)=>{
console.log(data)
dispatch({
  type:"Products",
  payload:data
})
}
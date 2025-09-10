import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { logoutfunctin } from "../redux/auth/action";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Logout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("user");
    dispatch(logoutfunctin());
    toast.success("You have logged out!", { position: "top-center" });
    setTimeout(()=>{
        navigate("/login")
    },2000)
  }, [dispatch, navigate]);

  return null;
}

export default Logout;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signupAction } from "../redux/auth/action";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Signup() {
  const navigate = useNavigate();
  const [userdata, setUserdata] = useState({ name: "", email: "", password: "" });
  const data = useSelector((state) => state.auth);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();

  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\-]).{8,}$/;

  // ✅ Validation
  const validate = () => {
    let tempErrors = {};
    if (!userdata.name.trim()) tempErrors.name = "Name is required";
    if (!userdata.email) tempErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(userdata.email)) tempErrors.email = "Invalid email format";
    if (!userdata.password) tempErrors.password = "Password is required";
    else if (!strongPasswordRegex.test(userdata.password))
      tempErrors.password =
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special symbol";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

 
  const handlesubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      dispatch(signupAction(userdata));
    }
  };

  
  useEffect(() => {
    
    if (data.isloggedin && data.user) {
      console.log(user)
      toast.success("Signup successful! Redirecting...", {
        position: "top-center",
        autoClose: 2000,
      });

      localStorage.setItem("user" , JSON.stringify(data))

      setTimeout(() => {
        navigate("/");
      }, 2200);
    }

    if (error) {
      toast.error(error, {
        position: "top-center",
        autoClose: 3000,
      });
    }
  }, [isloggedin, user, error, navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-black px-4 sm:px-6">
      <form
        onSubmit={handlesubmit}
        className="bg-white text-black p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-sm sm:max-w-md flex flex-col gap-4"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-center">Sign Up</h2>

        <input
          type="text"
          value={userdata.name}
          placeholder="Enter name"
          onChange={(e) => setUserdata({ ...userdata, name: e.target.value })}
          className="border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black w-full"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

        <input
          type="email"
          value={userdata.email}
          placeholder="Enter email"
          onChange={(e) => setUserdata({ ...userdata, email: e.target.value })}
          className="border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black w-full"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          type="password"
          value={userdata.password}
          placeholder="Enter password"
          onChange={(e) => setUserdata({ ...userdata, password: e.target.value })}
          className="border border-gray-400 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black w-full"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <button
          type="submit"
          className="bg-black text-white py-2 rounded-md hover:bg-gray-800 transition-all duration-300 w-full"
        >
          Sign Up
        </button>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Signup;

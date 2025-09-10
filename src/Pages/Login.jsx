import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logginAction } from "../redux/auth/action";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { User } from "lucide-react";

function Login() {
  const [login, setLogin] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const data = useSelector((state) => state.auth);

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(logginAction(login));
  };


useEffect(() => {
  console.log("Redux Auth State:", data);

  if (data.error) {
    toast.error(data.error, { position: "top-center" });
  } else if (data.isloggedin && data.user) {
    // Save only user + isloggedin
    localStorage.setItem(
      "user",
      JSON.stringify({ user: data.user, isloggedin: true })
    );

    toast.success("Login successful!", { position: "top-center" });
    setTimeout(() => {
      navigate("/");
    }, 1500);
  }
}, [data, navigate]);


  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-white rounded-2xl shadow-2xl">
        <div className="px-6 md:px-10 pt-8 md:pt-10">
          <h1 className="text-2xl md:text-3xl font-extrabold text-black text-center">
            Login
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="px-6 md:px-10 pb-8 md:pb-10 pt-6 space-y-4 md:space-y-6"
        >
          <div className="space-y-2">
            <label htmlFor="email" className="block text-black font-semibold">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={login.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-black font-semibold"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={login.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-black px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white font-semibold rounded-lg px-4 py-3 transition-opacity duration-200 hover:opacity-90"
          >
            Login
          </button>

          <div className="flex items-center justify-center">
            <span className="text-black">OR</span>
          </div>

          <p className="text-center text-black">
            Don’t have an account?{" "}
            <Link to="/signup" className="font-bold underline">
              Sign up
            </Link>
          </p>
        </form>
      </div>


      <ToastContainer />
    </div>
  );
}

export default Login;

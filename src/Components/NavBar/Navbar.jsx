import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingCart, User, PlusCircle } from "lucide-react"; 
import { useSelector } from "react-redux";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isloggedin, user } = useSelector((state) => state.auth);
  const [storedUser, setStoredUser] = useState(null);

 
  useEffect(() => {
  if(isloggedin && user){
       const userData = JSON.parse(localStorage.getItem("user"));
      setStoredUser(userData?.user || null); 
      console.log("From Navbar (LocalStorage):", userData);
}
    
  }, [user, isloggedin]);
 const AuthButton = ({ mobile }) =>
    isloggedin ? (
      <Link to="/logout" className={mobile ? "w-full" : ""}>
        <button
          className={`${
            mobile ? "w-full block" : "hidden md:block"
          } bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition`}
        >
          Logout
        </button>
      </Link>
    ) : (
      <Link to="/login" className={mobile ? "w-full" : ""}>
        <button
          className={`${
            mobile ? "w-full block" : "hidden md:block"
          } bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition`}
        >
          Login
        </button>
      </Link>
    );

  return (
    <nav className="bg-black text-white px-4 py-3 shadow-md fixed top-0 w-full z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* LEFT: Hamburger + Logo */}
        <div className="flex items-center gap-3">
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
          <h1 className="text-2xl font-bold">YouthFashion</h1>
        </div>

        {/* CENTER: Nav Links (desktop) */}
        <div className="hidden md:flex gap-8 text-lg">
          <Link to="/" className="hover:text-gray-400 hover:underline">
            Home
          </Link>
          <Link to="/clothing" className="hover:text-gray-400 hover:underline">
            Clothing
          </Link>
          <Link to="/footwear" className="hover:text-gray-400 hover:underline">
            Footwear
          </Link>
          <Link to="/accessories" className="hover:text-gray-400 hover:underline">
            Accessories
          </Link>
          <Link to="/about" className="hover:text-gray-400 hover:underline">
            About
          </Link>
        </div>

        {/* RIGHT: Search + Cart/Admin + User + Auth */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="hidden md:block px-3 py-1 rounded-md text-black outline-none"
          />
          <AuthButton /> 

       
          {storedUser?.user?.role === "admin" ? (
            <Link to="/add-product">
              <PlusCircle size={26} className="hover:text-gray-400 transition" />
            </Link>
          ) : (
            <Link to="/cart">
              <ShoppingCart size={26} className="hover:text-gray-400 transition" />
            </Link>
          )}

          <User size={26} className="hover:text-gray-400 transition cursor-pointer" />
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-black text-white flex flex-col items-center gap-4 py-4">
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-2 rounded-md text-black w-11/12 outline-none"
          />
          <Link to="/" className="hover:text-gray-400 text-lg hover:underline">
            Home
          </Link>
          <Link to="/clothing" className="hover:text-gray-400 text-lg hover:underline">
            Clothing
          </Link>
          <Link to="/footwear" className="hover:text-gray-400 text-lg hover:underline">
            Footwear
          </Link>
          <Link to="/accessories" className="hover:text-gray-400 text-lg hover:underline">
            Accessories
          </Link>
          <Link to="/about" className="hover:text-gray-400 text-lg hover:underline">
            About
          </Link>
          <AuthButton mobile /> {/* Mobile Auth Button */}
        </div>
      )}
    </nav>
  );
}

export default Navbar;

import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate()
  const logOut = () => {
      localStorage.clear()
      navigate('/')
      alert('logged out succcessfuully')
  }


  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm border-b z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          to="/home"
          className="text-2xl font-bold tracking-wide text-stone-900"
        >
          90's
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-700">
          <Link to="/home" className="hover:text-black transition">
            Home
          </Link>
          <Link to="" className="hover:text-black transition">
            About
          </Link>
          <Link to="" className="hover:text-black transition">
            Contact
          </Link>
        </nav>

        {/* Profile Avatar */}
        <div className="flex items-center gap-4 relative">
          <div className="w-9 h-9 rounded-full bg-stone-900 text-white flex items-center justify-center text-sm font-semibold cursor-pointer hover:scale-105 transition ">
           <span> A</span>

            <div onClick={logOut} className="absolute top-10">
              LogOut
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

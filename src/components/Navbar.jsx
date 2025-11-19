import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";
import Logo from "../assets/logo.png";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-white shadow-sm px-4 py-3 flex items-center justify-between relative">
    
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} className="w-10" alt="Logo" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
            WarmPaws
          </h2>
        </Link>
      </div>

      <div className="hidden md:flex items-center gap-5">
        <NavLink to="/" className={({ isActive }) => (isActive ? "font-semibold text-primary" : "")}>
          Home
        </NavLink>
        <NavLink to="/services" className={({ isActive }) => (isActive ? "font-semibold text-primary" : "")}>
          Services
        </NavLink>

        {user && (
          <NavLink to="/profile" className={({ isActive }) => (isActive ? "font-semibold text-primary" : "")}>
            My Profile
          </NavLink>
        )}

        {user ? (
          <div className="flex items-center gap-2">
            <div className="relative group">
              {user.photoURL ? (
                <img src={user.photoURL} alt="avatar" className="w-10 h-10 rounded-full" />
              ) : (
                <FaUserCircle size={32} />
              )}
              <div className="absolute -bottom-8 left-0 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                {user.displayName || user.email}
              </div>
            </div>
            <button onClick={handleLogout} className="btn btn-sm btn-outline">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-sm">
              Login
            </Link>
            <Link to="/signup" className="btn btn-sm btn-outline">
              Register
            </Link>
          </div>
        )}
      </div>

      
      <div className="md:hidden">
        <button onClick={toggleMenu} className="text-2xl">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center py-4 gap-3 md:hidden z-50">
          <NavLink onClick={toggleMenu} to="/" className="hover:text-primary">
            Home
          </NavLink>
          <NavLink onClick={toggleMenu} to="/services" className="hover:text-primary">
            Services
          </NavLink>
          {user && (
            <NavLink onClick={toggleMenu} to="/profile" className="hover:text-primary">
              My Profile
            </NavLink>
          )}

          {user ? (
            <button onClick={handleLogout} className="btn btn-sm btn-outline w-32">
              Logout
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <Link onClick={toggleMenu} to="/login" className="btn btn-sm w-32">
                Login
              </Link>
              <Link onClick={toggleMenu} to="/signup" className="btn btn-sm btn-outline w-32">
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

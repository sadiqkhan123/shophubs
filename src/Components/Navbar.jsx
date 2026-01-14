import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AiOutlineHome, AiOutlineShoppingCart, AiOutlineSearch, AiOutlineLogout } from "react-icons/ai";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice"; // Apna correct path dein

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Redux se data nikalna
  const products = useSelector((state) => state.cart.products);
  const isAuth = useSelector((state) => state.auth.isAuthenticated);

  const handleLogout = () => {
    dispatch(logout());
    setOpen(false);
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold flex items-center gap-1"
      : "text-gray-700 hover:text-blue-600 flex items-center gap-1";

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-18">
          
          {/* Logo */}
          <NavLink to="/" className="text-3xl font-bold text-blue-800">
            ShopHub
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <ul className="flex gap-6 font-medium items-center">
              <li>
                <NavLink to="/" className={linkClass}>
                  <AiOutlineHome size={20} /> Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/cart" className="relative flex items-center gap-1">
                  <AiOutlineShoppingCart size={20} /> Cart
                  {products.length > 0 && (
                    <span className="absolute -top-2 -right-2 text-xs w-5 h-5 flex items-center justify-center bg-red-600 text-white rounded-full">
                      {products.length}
                    </span>
                  )}
                </NavLink>
              </li>
            </ul>

            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-8 pr-4 py-1 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <AiOutlineSearch className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>

            {/* CONDITIONAL RENDERING: Login/Signup vs Logout */}
            <div className="flex gap-2">
              {!isAuth ? (
                <>
                  <NavLink to="/login" className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200">
                    Login
                  </NavLink>
                  <NavLink to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Signup
                  </NavLink>
                </>
              ) : (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition"
                >
                  <AiOutlineLogout size={18} /> Logout
                </button>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <ul className="md:hidden flex flex-col space-y-4 py-4 font-medium border-t">
            <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>
              <AiOutlineHome size={20} /> Home
            </NavLink>

            <NavLink to="/cart" className={linkClass} onClick={() => setOpen(false)}>
              <AiOutlineShoppingCart size={20} /> Cart
            </NavLink>

            {/* Mobile Auth Buttons */}
            <div className="flex flex-col gap-2 pt-2">
              {!isAuth ? (
                <div className="flex gap-2">
                  <NavLink to="/login" className="flex-1 bg-gray-100 text-center py-2 rounded-lg" onClick={() => setOpen(false)}>
                    Login
                  </NavLink>
                  <NavLink to="/signup" className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg" onClick={() => setOpen(false)}>
                    Signup
                  </NavLink>
                </div>
              ) : (
                <button
                  onClick={handleLogout}
                  className="w-full flex justify-center items-center gap-2 bg-red-500 text-white py-2 rounded-lg"
                >
                  <AiOutlineLogout size={18} /> Logout
                </button>
              )}
            </div>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

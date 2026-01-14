import React from "react";
import { AiOutlineFacebook, AiOutlineTwitter, AiOutlineInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">ShopHub</h2>
          <p className="text-gray-400">
            Your one-stop shop for all your favorite products. Quality and convenience guaranteed.
          </p>
        </div>

        {/* Links Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-blue-500">Home</a></li>
            <li><a href="/cart" className="hover:text-blue-500">Cart</a></li>
            <li><a href="/login" className="hover:text-blue-500">Login</a></li>
            <li><a href="/signup" className="hover:text-blue-500">Signup</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-4">Customer Services</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-blue-500">Contact Us</a></li>
            <li><a href="/cart" className="hover:text-blue-500">ShippingInfo</a></li>
            <li><a href="/login" className="hover:text-blue-500">Returns</a></li>
            <li><a href="/signup" className="hover:text-blue-500">FAQ</a></li>
          </ul>
        </div>

        {/* Social Section */}
        <div>
          <h2 className="text-xl font-bold mb-4">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-blue-500"><AiOutlineFacebook size={24} /></a>
            <a href="#" className="hover:text-blue-500"><AiOutlineTwitter size={24} /></a>
            <a href="#" className="hover:text-blue-500"><AiOutlineInstagram size={24} /></a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-800 text-gray-400 text-center py-4 mt-6">
        &copy; {new Date().getFullYear()} ShopHub. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

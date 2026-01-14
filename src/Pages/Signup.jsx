// src/Pages/Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    accountType: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert("Account created successfully");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-center mb-2">ShopHub</h1>
        <p className="text-center text-gray-500 mb-6">Create your account</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input type="email" name="email" placeholder="you@gmail.com" value={formData.email} onChange={handleChange} className="border p-2 rounded" required />
          <input type="password" name="password" placeholder="••••••••" value={formData.password} onChange={handleChange} className="border p-2 rounded" required />
          <input type="password" name="confirmPassword" placeholder="••••••••" value={formData.confirmPassword} onChange={handleChange} className="border p-2 rounded" required />
          <select name="accountType" value={formData.accountType} onChange={handleChange} className="border p-2 rounded" required>
            <option value="">Select Account Type</option>
            <option value="user">Buyer</option>
            <option value="Admin">Seller</option>
          </select>
          <button className="bg-blue-600 text-white py-2 rounded">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;

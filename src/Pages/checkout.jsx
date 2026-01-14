import React, { useState } from "react";
import { MdLocationOn } from "react-icons/md";
import { FaCreditCard } from "react-icons/fa";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// ✅ 1. InputField ko bahar rakha hai taaki "Input Focus Loss" issue fix ho jaye
const InputField = ({ label, name, value, onChange, errors, placeholder = "", type = "text" }) => (
  <div className="flex flex-col gap-1 w-full">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`p-3 border rounded-lg outline-none transition ${
        errors[name] ? "border-red-500 bg-red-50" : "border-gray-300 focus:border-blue-500"
      }`}
    />
    {errors[name] && <span className="text-red-500 text-xs font-medium">{errors[name]}</span>}
  </div>
);

function Checkout() {
  const [formdata, setformdata] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const navigate = useNavigate()

  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // ✅ Data ko navigate ke sath bhej rahe hain
      navigate("/order", { 
        state: { 
          customerInfo: formdata, 
          orderItems: cart.products, 
          totalAmount: cart.totalPrice + 15 
        } 
      });
    }
  };

  const [errors, setErrors] = useState({});
  const cart = useSelector((state) => state.cart);

  const regex = {
    fullName: /^[a-zA-Z\s]{3,}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    zip: /^[0-9]{5}$/,
    cardNumber: /^[0-9]{16}$/,
    expiry: /^(0[1-9]|1[0-2])\/([0-9]{2})$/,
    cvv: /^[0-9]{3}$/
  };

  const validateForm = () => {
    let newErrors = {};

    if (!regex.fullName.test(formdata.fullName)) newErrors.fullName = "Name must be 3+ letters";
    if (!regex.email.test(formdata.email)) newErrors.email = "Enter a valid email";
    if (!formdata.address.trim()) newErrors.address = "Address is required";
    if (!formdata.city.trim()) newErrors.city = "City is required";
    if (!formdata.state.trim()) newErrors.state = "State is required";
    if (!regex.zip.test(formdata.zip)) newErrors.zip = "Zip must be 5 digits";
    if (!regex.cardNumber.test(formdata.cardNumber.replace(/\s/g, ""))) newErrors.cardNumber = "Card must be 16 digits";
    if (!regex.expiry.test(formdata.expiry)) newErrors.expiry = "Use MM/YY";
    if (!regex.cvv.test(formdata.cvv)) newErrors.cvv = "CVV must be 3 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformdata({ ...formdata, [name]: value });
    
    // Typing ke waqt error message hatane ke liye
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* ================= LEFT SIDE (FORMS) ================= */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            
            {/* SHIPPING INFO */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xl font-bold text-gray-800 border-b pb-4">
                <MdLocationOn className="text-blue-600" />
                Shipping Information
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField label="Full Name" name="fullName" value={formdata.fullName} onChange={handleChange} errors={errors} placeholder="John Doe" />
                <InputField label="Email Address" name="email" value={formdata.email} onChange={handleChange} errors={errors} placeholder="john@example.com" />
              </div>
              
              <InputField label="Street Address" name="address" value={formdata.address} onChange={handleChange} errors={errors} placeholder="123 Main St" />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <InputField label="City" name="city" value={formdata.city} onChange={handleChange} errors={errors} />
                <InputField label="State" name="state" value={formdata.state} onChange={handleChange} errors={errors} />
                <InputField label="Zip Code" name="zip" value={formdata.zip} onChange={handleChange} errors={errors} placeholder="12345" />
              </div>
            </div>

            {/* PAYMENT INFO */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8 space-y-6">
              <div className="flex items-center gap-2 text-xl font-bold text-gray-800 border-b pb-4">
                <FaCreditCard className="text-blue-600" />
                Payment Information
              </div>
              
              <InputField label="Card Number" name="cardNumber" value={formdata.cardNumber} onChange={handleChange} errors={errors} placeholder="1234 5678 9101 1121" />
              
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Expiry Date" name="expiry" value={formdata.expiry} onChange={handleChange} errors={errors} placeholder="MM/YY" />
                <InputField label="CVV" name="cvv" value={formdata.cvv} onChange={handleChange} errors={errors} placeholder="123" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-lg active:scale-95"
              onClick={(e)=>handleSubmit(e)}
            >
              PlaceOrder
            </button>
          </form>

          {/* ================= RIGHT SIDE (SUMMARY) ================= */}
          <div className="bg-white rounded-2xl shadow-sm border p-6 h-fit sticky top-6">
            <h2 className="text-xl font-bold mb-6 text-gray-800">Order Summary</h2>
            
            <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
              {cart.products.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <p className="font-semibold text-gray-800 line-clamp-1">{item.title}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-gray-700">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${cart.totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>$10.00</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>$5.00</span>
              </div>
              <div className="flex justify-between text-xl font-bold text-gray-900 pt-3 border-t">
                <span>Total</span>
                <span className="text-blue-600">${(cart.totalPrice + 15).toFixed(2)}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
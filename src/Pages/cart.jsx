import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import emptycart from "../assets/images/emptycart.webp";
import { FaTrash } from "react-icons/fa";
import { increment, decrement, removeItem } from "../redux/cartSlice";

function Cart() {
  const isAuth = useSelector((state) => state.auth.isAuthenticated);
  const { products, totalPrice, totalQuantity } = useSelector((state) => state.cart);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <img src={emptycart} alt="Empty Cart" className="w-64 mb-6" />
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <p className="text-gray-500 mt-2">Add some products to see them here</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* LEFT SIDE - ITEMS */}
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-3xl font-bold mb-4">Shopping Cart</h1>
        {products.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white shadow rounded-lg p-4">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded" />
              <div>
                <h1 className="font-semibold text-lg">{item.title}</h1>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-blue-600 font-bold">${item.price}</p>
              </div>
            </div>

            <div className="relative flex flex-col items-end gap-2 pr-6">
              <button 
                onClick={() => dispatch(removeItem(item.id))}
                className="absolute top-0 right-0 text-red-500 hover:text-red-700"
              >
                <FaTrash />
              </button>

              <div className="flex items-center gap-3 mt-8 border rounded px-2 py-1">
                <button onClick={() => dispatch(decrement(item.id))} className="font-bold">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increment(item.id))} className="font-bold">+</button>
              </div>

              <p className="font-bold text-gray-700">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* RIGHT SIDE - SUMMARY */}
      <div className="bg-white shadow rounded-lg p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <div className="flex justify-between mb-2">
          <span>Items ({totalQuantity})</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span>Shipping</span>
          <span className="text-green-600">FREE</span>
        </div>
        <div className="flex justify-between mb-4">
          <span>Tax</span>
          <span>$5.00</span>
        </div>
        <hr />
        <div className="flex justify-between text-lg font-bold mt-4">
          <span>Total</span>
          <span className="text-blue-600">${(totalPrice + 5).toFixed(2)}</span>
        </div>

        {/* Checkout Button */}
        <div className="w-full mt-6">
        
<button
  onClick={() => navigate("/checkout")}
  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
>
  Proceed to Checkout
</button>
        </div>
      </div>
    </div>
  );
}

export default Cart;

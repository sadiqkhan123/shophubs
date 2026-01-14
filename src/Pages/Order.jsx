import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Order() {
  const location = useLocation();
  const navigate = useNavigate();

  // Safety check
  if (!location.state) {
    navigate("/");
    return null;
  }
  const { orderItems, customerInfo, totalAmount } = location.state;
  console.log(customerInfo)

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-5xl mx-auto bg-blue-50 rounded-xl">

        <div className="flex flex-col p-6 gap-4">
          <h1 className="text-2xl font-semibold">
            Thank you for your Order!
          </h1>

          <p className="text-gray-700">
            Your order has been placed successfully. You will receive a confirmation email shortly.
          </p>

          {/* ================= ORDER INFO ================= */}
          <div>
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <p>Order Number: <strong>123456</strong></p>
          </div>

          {/* ================= SHIPPING ================= */}
          <div>
            <h2 className="text-xl font-semibold mt-4">
              Shipping Information
            </h2>
            <p>Name: {customerInfo.fullName}</p>
            <p>Email: {customerInfo.email}</p>
            <p>Address: {customerInfo.address}</p>
            <p>
              {customerInfo.city}, {customerInfo.state} - {customerInfo.zip}
            </p>
          </div>

          {/* ================= ITEMS ================= */}
          <div>
            <h2 className="text-xl font-semibold mt-4">
              Items Ordered
            </h2>

            {orderItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between border-b py-2"
              >
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* ================= TOTAL ================= */}
          <div className="flex justify-between text-xl  mt-6">
            <span>Total Price</span>
            <span className="text-blue-600">
              ${totalAmount.toFixed(2)}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Order;

import React from "react";
import { addToCart } from "../redux/cartSlice";
import { useDispatch } from "react-redux";
import {useNavigate} from "react-router-dom"


function ProductCard({ products }) {
  const dispatch = useDispatch();
  const  navigate = useNavigate();

  const  handleAddtocart =(e,product)=>{
         e.stopPropagation()
         e.preventDefault()
         dispatch(addToCart(product))
         alert("Product added successfully")
  }
  
  return (
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {products.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
          onClick={()=>navigate(`/product/${item.id}`)}
        >
          {/* Image */}
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-48 object-cover bg-yellow-400"
          />

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-lg truncate">
              {item.title}
            </h3>

            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
              Premium quality product with best performance
            </p>

            {/* Rating */}
            <div className="flex items-center text-yellow-500 text-sm mt-2">
              ⭐ 4.5 <span className="text-gray-400 ml-1">(4.5)</span>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center mt-4">
              <span className="text-xl font-bold text-blue-600">
                ${item.price}
              </span>

              <button 
              onClick ={(e)=>handleAddtocart(e,item)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                🛒 Add
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductCard;

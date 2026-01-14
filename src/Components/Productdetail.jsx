import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, increment, decrement } from "../redux/cartSlice";

function ProductDetail() {
  const { id } = useParams();
  console.log(id)
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // All products (from productSlice)
  const products = useSelector(
    (state) => state.products.products
  );


  // Cart products (from cartSlice)
  const cartProducts = useSelector(
    (state) => state.cart.products
  );
  console.log(cartProducts)

  const product = products.find(
    (item) => item.id === Number(id)
  );
  console.log(product)

  const cartItem = cartProducts.find(
    (item) => item.id === Number(id)
  );
  console.log(cartItem)

  if (!product) {
    return (
      <h2 className="text-center mt-10 text-xl">
        Product not found
      </h2>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="text-blue-600 mb-6"
      >
        ← Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* IMAGE */}
        <img
          src={product.image}
          alt={product.title}
          className="w-full rounded-lg bg-yellow-300"
        />

        {/* INFO */}
        <div>
          <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold mt-3">
            {product.title}
          </h1>

          <p className="text-yellow-500 mt-2">
            ⭐ 4.5 (128 reviews)
          </p>

          <h2 className="text-2xl font-bold text-blue-600 mt-4">
            ${product.price}
          </h2>

          <p className="text-gray-600 mt-4">
            Premium quality product with best performance
          </p>

          {/* CART ACTIONS */}
          {!cartItem ? (
            <button
              onClick={() => dispatch(addToCart(product))}
              className="w-full mt-8 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              🛒 Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={() => dispatch(decrement(product.id))}
                className="px-4 py-2 border rounded-lg"
              >
                −
              </button>

              <span className="font-semibold">
                {cartItem.quantity}
              </span>

              <button
                onClick={() => dispatch(increment(product.id))}
                className="px-4 py-2 border rounded-lg"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;

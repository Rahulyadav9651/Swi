import React from 'react'
import { useSelector } from "react-redux"
import CartItem from '../component/CartItem'
import { Link } from "react-router-dom";

const Cart = () => {
  const cart = useSelector((state) => state.cart.item);


  const totalAmount = cart.reduce((acc, curr) => acc + curr.itemPrice, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      {cart.length > 0 ? (
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row gap-8">

          {/* Cart Items */}
          <div className="flex-1 flex flex-col gap-4">
            <h1 className="text-2xl font-bold text-gray-800">
              Your Cart <span className="text-gray-400 text-base font-normal">{cart.length} items</span>
            </h1>
            {cart.map((item, index) => (
              <CartItem key={item.itemID} item={item} itemIndex={index} />
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-72 h-fit bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
            <h2 className="text-lg font-bold text-gray-800">Order Summary</h2>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-sm text-gray-500">
              <span>Total Items</span>
              <span className="font-semibold text-gray-800">{cart.length}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-800">₹{totalAmount.toFixed(2)}</span>
            </div>
            <hr className="border-gray-100" />
            <div className="flex justify-between text-base font-bold text-gray-800">
              <span>Total</span>
              <span className="text-green-600">₹{totalAmount.toFixed(2)}</span>
            </div>
            <button className="w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition duration-200">
              Checkout Now →
            </button>
          </div>

        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center">
          <h1 className="text-3xl font-bold text-gray-700">Your cart is empty</h1>
          <p className="text-gray-400">Looks like you haven't added anything yet.</p>
          <Link to="/">
            <button className="mt-2 bg-gray-900 hover:bg-gray-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-200">
              Shop Now
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
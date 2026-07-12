import { FcDeleteDatabase } from "react-icons/fc"
import React from 'react'
import { useDispatch } from "react-redux"

import { removeItem } from '../Utils/cartSlice';

const CartItem = ({ item, itemIndex }) => {
  const dispatch = useDispatch();

  if (!item) return null;

  const removeFromCart = () => {
    dispatch(removeItem(item.itemID));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-3 sm:p-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-6 hover:scale-[1.01] transition duration-200">

      <img
        src={item.imageUrl}
        className='w-full h-32 sm:w-24 sm:h-24 rounded-lg object-cover flex-shrink-0'
        alt={item.restaurantName}
      />

      <div className='flex flex-col gap-1 flex-1 w-full text-center sm:text-left'>
        <h2 className='text-base sm:text-lg font-semibold text-gray-800 truncate'>
          {item.restaurantName}
        </h2>

        <p className='text-sm text-gray-600 font-medium'>
          {item.itemName}
        </p>

        <p className='text-xs sm:text-sm text-gray-500 line-clamp-2'>
          {item.itemDescription}
        </p>

        <p className='text-sm font-semibold text-gray-900'>
          ₹{item.itemPrice}
        </p>
      </div>

      <button
        onClick={removeFromCart}
        className="text-2xl cursor-pointer hover:scale-110 transition duration-200 self-center sm:self-auto"
        aria-label="Remove item"
      >
        <FcDeleteDatabase />
      </button>

    </div>
  );
};

export default CartItem;
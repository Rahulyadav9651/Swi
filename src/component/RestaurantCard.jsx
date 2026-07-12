import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../Utils/cartSlice';

const RestaurantCard = ({ resData }) => {

  const cart = useSelector((state) => state.cart.item);
  const dispatch = useDispatch();

  const addTocart = () => {
    if (!resData) return;
    dispatch(addItem(resData));
  }

  const removeFromCart = () => {
    dispatch(removeItem(resData.itemID));
  }

  const isInCart = cart.some((p) => p.itemID === resData.itemID);

  return (
    <div className='w-full max-w-[300px] h-auto min-h-[320px] sm:h-[350px] rounded-xl border border-gray-200 shadow-md hover:shadow-2xl transition-shadow duration-300 m-auto sm:m-2.5 overflow-hidden bg-white flex flex-col'>

      <img
        src={resData.imageUrl}
        className='w-full h-32 sm:h-40 object-cover'
        alt={resData.restaurantName}
      />

      <div className='p-3 sm:p-4 flex flex-col gap-1 flex-1'>
        <h2 className='text-base sm:text-lg font-semibold text-gray-800 truncate'>
          {resData.restaurantName}
        </h2>

        <p className='text-sm text-gray-600 font-medium'>
          {resData.itemName}
        </p>

        <p className='text-xs sm:text-sm text-gray-500 line-clamp-2'>
          {resData.itemDescription}
        </p>

        <div className='mt-auto flex items-center justify-between pt-2'>
          <span className='text-sm sm:text-base font-bold text-gray-900'>
            ₹{resData.itemPrice}
          </span>
          {resData.Price && (
            <span className='text-xs text-gray-400'>
              {resData.Price}
            </span>
          )}
        </div>

        {isInCart
          ? <button onClick={removeFromCart} className='cursor-pointer text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[11px] sm:text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white transition duration-300 ease-in w-full sm:w-auto'>Remove Item</button>
          : <button onClick={addTocart} className='cursor-pointer text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[11px] sm:text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white transition duration-300 ease-in w-full sm:w-auto'>Add to Cart</button>
        }

      </div>

    </div>
  )
}

export default RestaurantCard
import React from 'react'

const RestaurantmenuCard = ({ item }) => {
  return (
    <div className='w-[200px] h-[250px] rounded-xl border border-gray-200 shadow-md hover:shadow-2xl transition-shadow duration-300 m-2.5 overflow-hidden bg-white flex flex-col'>
      <div className='p-5 flex flex-col gap-2 flex-1'>
        <h1 className='text-lg font-bold text-gray-800 truncate'>
          {item.restaurantName}
        </h1>

        <p className='text-sm text-gray-500 line-clamp-2'>
          {item.address}
        </p>

        <div className='flex items-center gap-2 mt-1'>
          <span className='text-xs font-medium bg-orange-100 text-orange-600 px-2.5 py-1 rounded-full'>
            {item.type}
          </span>
        </div>

        <div className='mt-auto pt-3 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='h-4 w-4 text-gray-400'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M8 7h12m0 0l-4-4m4 4l-4 4M4 17h12m0 0l-4 4m4-4l-4-4'
            />
          </svg>
          <span>Parking: {item.parkingLot}</span>
        </div>
      </div>
    </div>
  )
}

export default RestaurantmenuCard
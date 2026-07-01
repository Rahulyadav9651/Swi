import React from 'react'

const RestaurantCard = ({ resData }) => {
  
  return (

      

    
    <div className='w-[300px] h-[300px] border   m-2.5 '>

     <div>
 <img
        src={resData.imageUrl}
        className='w-[200px]'
        alt={resData.restaurantName}
      />
      <p>{resData.restaurantName}</p>
      <p>{resData.Price}</p>
      <p>{resData.itemName}</p>
      <p>{resData.itemPrice}</p>
      <p>{resData.itemDescription}</p>


     </div>

    </div>
    
  )
}

export default RestaurantCard
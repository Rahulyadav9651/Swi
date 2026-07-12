import React from 'react'




const About = () => {
  return (
    <div className='max-w-4xl mx-auto px-4 py-12'>
      <div className='text-center mb-10'>
        <h1 className='text-4xl font-bold text-gray-800 mb-3'>About Us</h1>
        <h2 className='text-lg text-orange-500 font-medium'>
          Online Food Delivery, Made Simple
        </h2>
      </div>

      <div className='bg-white shadow-md rounded-xl p-8 border border-gray-100 space-y-4 text-gray-600 leading-relaxed'>
        <p>
          We're on a mission to bring your favorite restaurants straight to
          your doorstep — fast, fresh, and hassle-free. Whether you're
          craving comfort food or something new, we connect you with the
          best local eateries in just a few clicks.
        </p>
        <p>
          Founded with a passion for great food and great service, our
          platform makes discovering, ordering, and enjoying meals easier
          than ever.
        </p>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10'>
        <div className='bg-white shadow-sm rounded-xl p-6 text-center border border-gray-100'>
          <h3 className='text-2xl font-bold text-orange-500'>500+</h3>
          <p className='text-gray-500 text-sm mt-1'>Restaurant Partners</p>
        </div>
        <div className='bg-white shadow-sm rounded-xl p-6 text-center border border-gray-100'>
          <h3 className='text-2xl font-bold text-orange-500'>50k+</h3>
          <p className='text-gray-500 text-sm mt-1'>Happy Customers</p>
        </div>
        <div className='bg-white shadow-sm rounded-xl p-6 text-center border border-gray-100'>
          <h3 className='text-2xl font-bold text-orange-500'>30 min</h3>
          <p className='text-gray-500 text-sm mt-1'>Average Delivery Time</p>
        </div>
      </div>


      
    </div>




    
  )
}

export default About
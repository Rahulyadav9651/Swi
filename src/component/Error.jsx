import React from 'react'
import { useRouteError, Link } from 'react-router-dom'

const Error = () => {
  const err = useRouteError()
console.log(err);
  return (
    <div className='min-h-[70vh] flex flex-col items-center justify-center px-4 text-center'>
      <h1 className='text-6xl font-bold text-orange-500 mb-4'>
        {err?.status || 'Oops!'}
      </h1>
      <h2 className='text-2xl font-semibold text-gray-800 mb-2'>
        Something went wrong
      </h2>
      <p className='text-gray-500 mb-8 max-w-md'>
        {err?.statusText || err?.message || 'An unexpected error occurred. Please try again.'}
      </p>
      <Link
        to='/'
        className='bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg px-6 py-2.5 text-sm transition-colors shadow-sm'
      >
        Go Back Home
      </Link>
    </div>
  )
}

export default Error
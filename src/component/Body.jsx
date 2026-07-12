import React from 'react'
import { useState, useEffect } from 'react';
import Spinner from './Spinner';
import RestaurantCard from './RestaurantCard'
import { Link } from 'react-router-dom';
import UseOnlineStatus from "../Utils/UseOnlineStatus";

const Body = () => {

  const [loading, setLoading] = useState(false);
  const [listRes, setListRes] = useState([]);
const [searchText, setSearchText]= useState("");
const [filterRes, setFilterRes]= useState([]);

  const handleReset = () => {
    const filtered = listRes.filter((item) => item.itemPrice > 200) // filter original, not state
    setFilterRes(filtered)
  }

  const fetchData = async () => {
    setLoading(true);
    const data = await fetch('/api/Restaurant/items')
    const json = await data.json();
    console.log(json);
    setListRes(json);
    setFilterRes(json);
    setLoading(false);
  }

  useEffect(() => {
    fetchData();
  }, [])

  function searchbtn(event) {
// const filterRes= listRes.filter((res)=>res.itemName.includes()===searchText);
const filterRes = listRes.filter((res) =>
      res.itemName.toLowerCase().includes(searchText.toLowerCase())
    );
setFilterRes(filterRes);
console.log(listRes);
 }


  function changeHandler(event){

setSearchText(event.target.value);

  }
const onlinestatus= UseOnlineStatus();
  if (onlinestatus === false) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="text-center bg-white shadow-lg rounded-2xl p-8 max-w-md">
        <h1 className="text-2xl font-semibold text-red-600 mb-2">
          You're Offline
        </h1>
        <p className="text-gray-600">
          Looks like you are offline!! Please check your connection.
        </p>
      </div>
    </div>
  );
}

  return (
    <div className='max-w-7xl mx-auto px-4 py-6'>
      {/* Controls */}
      <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8'>
        <input
          type='text'
          value={searchText}
          onChange={changeHandler}
          placeholder='Search Food'
          className='flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent shadow-sm'
        />

        <button
          onClick={searchbtn}
          className='cursor-pointer bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg px-5 py-2 text-sm transition-colors shadow-sm'
        >
          Search
        </button>

        <button
          onClick={handleReset}
          className='cursor-pointer border border-gray-300 hover:bg-gray-100 text-gray-700 font-medium rounded-lg px-5 py-2 text-sm transition-colors shadow-sm'
        >
          Top Rated
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className='flex justify-center items-center py-20'>
          <Spinner />
        </div>
      ) : listRes.length > 0 ? (
        <div className='flex flex-row flex-wrap gap-6 justify-center sm:justify-start'>
          {filterRes.map((item) => (
            
             <RestaurantCard key={item.id} resData={item} /> 




             
          ))}
        </div>
      ) : (
        <p className='text-center text-gray-500 text-lg py-20'>No Data Found</p>
      )}
    </div>
  )
}

export default Body
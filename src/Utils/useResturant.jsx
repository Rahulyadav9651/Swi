
import React from 'react'
import { useState, useEffect } from 'react';
const useResturant = () => {
  
const [resInfo, setResInfo]= useState(null);

    
    const fetchMenu = async ()=>{
        const data= await fetch("https://proxy.corsfix.com/?https://fakerestaurantapi.runasp.net/api/Restaurant")
        const json = await data.json();
        setResInfo(json);
        //console.log(json);

    }
    useEffect(()=>{
fetchMenu();
    },[])

    return resInfo;


}

export default useResturant

import logo from "../assets/image.png";
import { MdOutlineAddShoppingCart } from "react-icons/md";


import React from 'react'

const Header = () => {
  return (
    <div className="flex justify-between items-center px-8 py-4 shadow-md bg-white">
<div className="">
<img src={logo} className="h-16 w-auto text-3xl"></img>
    </div>

<nav >
    <ul className="flex items-center gap-5 text-gray-700">
<li className="cursor-pointer">Home</li>
<li className="cursor-pointer">About Us</li>
<li className="cursor-pointer">Contact US</li>
<li className="text-2xl cursor-pointer"><MdOutlineAddShoppingCart/></li>

    </ul>
    </nav>  

      
    </div>
  )
}

export default Header

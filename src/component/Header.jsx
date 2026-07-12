import logo from "../assets/image.png";
import { MdOutlineAddShoppingCart } from "react-icons/md";
import { HiMenu, HiX } from "react-icons/hi";
import { Link } from "react-router-dom";
import UseOnlineStatus from "../Utils/UseOnlineStatus";
import React, { useContext, useState } from 'react'
import UserContext from "../Utils/UserContext";
import { useSelector } from "react-redux";


const Header = () => {
  const onlinestatus = UseOnlineStatus();
  const { loggedInUser } = useContext(UserContext);
  const cartItem = useSelector((store) => store.cart.item);

  const [btnNameReact, setbtnNameReact] = useState("Login");
  const [menuOpen, setMenuOpen] = useState(false);

  function btnHandler() {
    btnNameReact === "Login" ? setbtnNameReact("Logout") : setbtnNameReact("Login");
  }

  return (
    <div className="flex justify-between items-center px-4 sm:px-8 py-4 shadow-md bg-white relative">
      <div className="flex items-center gap-3">
        <img src={logo} className="h-12 sm:h-16 w-auto" alt="logo" />
      </div>

      {/* Hamburger button - visible only on mobile */}
      <button
        className="md:hidden text-3xl text-gray-700"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <HiX /> : <HiMenu />}
      </button>

      {/* Nav - desktop inline, mobile dropdown */}
      <nav
        className={`
          md:static md:flex md:items-center md:w-auto md:shadow-none md:p-0
          absolute top-full left-0 w-full bg-white shadow-md p-4
          ${menuOpen ? "flex" : "hidden"}
        `}
      >
        <ul className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-5 text-gray-700 w-full md:w-auto">

          <li className="text-sm sm:text-base">OnlineStatus: {onlinestatus ? "✅" : "❌"}</li>

          <li className="cursor-pointer" onClick={() => setMenuOpen(false)}>
            <Link to="/">Home</Link>
          </li>
          <li className="cursor-pointer" onClick={() => setMenuOpen(false)}>
            <Link to="/about">About Us</Link>
          </li>
          <li className="cursor-pointer" onClick={() => setMenuOpen(false)}>
            <Link to="/contact">Contact US</Link>
          </li>

          <Link to="/cart" onClick={() => setMenuOpen(false)}>
            <li className="relative text-2xl sm:text-3xl flex items-center gap-2">
              <MdOutlineAddShoppingCart />
              <span className="md:hidden">Cart</span>
              {cartItem.length > 0 &&
                <span className="absolute -top-1 left-5 md:-right-2 md:left-auto bg-green-600 text-xs w-5 h-5 flex justify-center items-center animate-bounce rounded-full text-white">
                  {cartItem.length}
                </span>
              }
            </li>
          </Link>

          <div className="border p-2 rounded-sm cursor-pointer w-full md:w-auto">
            <button className="w-full md:w-auto" onClick={btnHandler}>{btnNameReact}</button>
          </div>

        </ul>
      </nav>

    </div>
  )
}

export default Header
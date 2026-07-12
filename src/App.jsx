import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './component/Header'
import Body from './component/Body'
import {createBrowserRouter,RouterProvider , Outlet} from "react-router-dom";
import Spinner from './component/Spinner'
import About from './component/About'
import Contact from './component/Contact'
import Error from './component/Error'
import RestaurantMenu from './component/RestaurantMenu'
import Cart from "./Utils/Cart"


const AppLayout =()=>{
  return(
<div >
<Header/>
<Outlet/>
  </div>
  )
}
const appRouter= createBrowserRouter([
{
  path:"/",
element:<AppLayout/>,

children:[
{
  path:"/",
  element:<Body/>

},

{
path:"/about",
element:<About/>
},
{
  path:"/contact",
  element:<Contact/>
},
{
  path:"/restaurants",
  element:<RestaurantMenu/>
},
{
  path:"/cart",
  element:<Cart/>
}

],
errorElement: <Error/>

},


])
function App() {
  return <RouterProvider router={appRouter}/>
}

export default App

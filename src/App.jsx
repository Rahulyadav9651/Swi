import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './component/Header'
import Body from './component/Body'
import RestaurantCard from './component/RestaurantCard'
import {res} from "./Data"

function App() {

   const [listRes, setListRes] = useState(res)

  const handleReset = () => {
    const filtered = res.filter((item) => item.itemPrice > 200) // filter original, not state
    setListRes(filtered)
  }

  



  return (
   <div >
<Header/>
<Body/>

  <div className=' m-3 cursor-pointer'><button onClick={handleReset} >Top Rated button</button></div>

<div className='flex flex-row flex-wrap '>
{
listRes.map((item)=>(
  <RestaurantCard key={item.id} resData={item} />
))

}
</div>



   </div>
  )
}

export default App

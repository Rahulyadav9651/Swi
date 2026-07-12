
import React, { useEffect, useState } from 'react'

const UseOnlineStatus = () => {
  const [onlineStatus, setOniinestatus]= useState(true);

useEffect(()=>{
window.addEventListener("offline",()=>{
setOniinestatus(false);
})

window.addEventListener("online",()=>{
setOniinestatus(true);
});


},[]);


    return onlineStatus;

}

export default UseOnlineStatus

import React, { useState } from 'react'
import Navbar from '../Navbar/Navbar';
import MyAds from '../MyAds/MyAds';
import Login from '../Modal/Login'
import Sell from '../Modal/Sell'


const MyAdsPage = () => {
    const [openModal,setModal] = useState(false);
    const [openModalSell,setModalSell] = useState(false)
  
    const toggleModal = ()=>{
      setModal(!openModal)
    }
  
    const toggleModalSell = ()=>{
      setModalSell(!openModalSell)
    }
  
  return (
    <div>
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
      <Login status={openModal} toggleModal={toggleModal} />
      <Sell status={openModalSell} toggleModalSell={toggleModalSell} />
      <MyAds/>
    </div>
  )
}

export default MyAdsPage

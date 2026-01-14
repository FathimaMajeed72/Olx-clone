import React from 'react'
import Home from './Components/Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Details from './Components/Details/Details'
import MyAdsPage from './Components/Pages/MyAdsPage'
import './App.css'

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/details' element={<Details/>}/>
        <Route path="/myads" element={<MyAdsPage />} />

      </Routes>
    </>
  )
}

export default App

import React, { useState, useRef, useEffect } from 'react'
import './Navbar.css'
import logo from '../../assets/symbol.png'
import search from '../../assets/search1.svg'
import arrow from '../../assets/arrow-down.svg'
import searchwhite from '../../assets/search.svg'
import {useAuthState} from 'react-firebase-hooks/auth'
import addBtn from '../../assets/addButton.png'
import { auth } from '../Firebase/Firebase.jsx'
import { signOut } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

const Navbar = (props) => {

  const [user] = useAuthState(auth);
  const {toggleModal, toggleModalSell} = props;

  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef(null)

  const navigate = useNavigate()

   const handleNameClick = () => {
    setShowDropdown((s) => !s)
  }

 
  const handleLogout = async () => {
    try {
      await signOut(auth)
      setShowDropdown(false)
      
      console.log('Logged out')
    } catch (error) {
      console.error('Logout failed', error)
      alert('Failed to logout. Try again.')
    }
  }

  
  useEffect(() => {
    const onDocumentClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', onDocumentClick)
    return () => document.removeEventListener('mousedown', onDocumentClick)
  }, [])

  return (
    <div>
      <nav className='fixed z-50 w-full p-2 pl-3 shadow-md bg-slate-100 border-solid border-b-white'>
        <img src={logo} alt="" className='w-12'/>
        <div className='relative location-search ml-5'>
            <img src={search} alt=""  className='absolute top-4 left-2 w-5'/>
            <input type="text" placeholder='Search city, area, or locality...' 
            className='w-[50px] sm:w-[150px] md:w-[250] lg:w-[270px] p-3 pl-8 pr-8 border-black border-solid border-2 rounded-md placeholder:text-ellipsis focus:outline-none focus:border-teal-300'/>
            <img src={arrow} alt="" className='absolute top-4 right-3 w-5 cursor-pointer'/>
        </div>

        <div className='ml-5 mr-2 relative w-full main-search flex items-center'>
          <input type="text" placeholder='Find Cars,mobile Phones, and More...' 
          className='w-full p-3 border-black border-solid border-2 rounded-md placeholder:text-ellipsis focus-outline-none focus:border-teal-300'/>
          <div style={{backgroundColor : '#002f34'}} className='flex justify-center items-center absolute top-0 right-0 h-full rounded-e-md w-12'>
            <img src={searchwhite} alt="Search icon" className='w-5'/>
          </div>
        </div>

        <div className='mx-1 sm:ml-5 sm:mr-5 relative lang'>
          <p className='font-bold mr-3'>English</p>
          <img src={arrow} alt="" className='w-5 cursor-pointer'/>
        </div>


        {
          !user?(
            <p onClick={toggleModal} className='font-bold underline ml-5 cursor-pointer' style={{color: '#002f34'}}>Login</p>
          ):(
            <div className='relative'>
                  <p onClick={handleNameClick} style={{color: '#002f34'}} className='font-bold ml-5 cursor-pointer select-none'>{user.displayName?.split(' ')[0] }</p>

                  
                  {/* Dropdown */}
                  {showDropdown && (
                    <div ref={dropdownRef} className='absolute right-0 mt-2 bg-white shadow-lg border p-3 rounded-md z-[9999]'>
                      <p onClick={() => navigate("/myads")} className="cursor-pointer text-sm hover:bg-gray-100 p-2 rounded">My Ads</p>

                      <p onClick={handleLogout} className="cursor-pointer text-sm hover:bg-gray-100 p-2 rounded">
                        Logout
                      </p>
                    </div>
                  )}


            </div>
          )
        }

        <img src={addBtn} 
              onClick={ user ? toggleModalSell : toggleModal}
               className='w-24 mx-1 sm:ml-5 sm:mr-5 shadow-xl rounded-full cursor-pointer'
                alt="" />

      </nav>


       <div className='w-full relative z-0 flex shadow-md p-2 pt-20 pl-10 pr-10 sm:pl-44 md:pr-44 sub-lists'>
              <ul className='list-none flex items-center justify-between w-full'>
                  <div  className='flex flex-shrink-0'>
                      <p  className='font-semibold uppercase all-cats'> All categories</p>
                      <img className='w-4 ml-2' src={arrow} alt="" />

                  </div>

                  <li>Cars</li>
                  <li>Motorcycles</li>
                  <li>Mobile Phones</li>
                  <li>For sale : Houses & Apartments</li>
                  <li>Scooter</li>
                  <li>Commercial & Other Vehicles</li>
                  <li>For rent : Houses & Apartments</li>
              </ul>

       </div>  




    </div>
  )
}

export default Navbar

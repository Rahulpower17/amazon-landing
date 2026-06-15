
import React from 'react'
import amazon from '../../public/amazon-logo4.png'
import Image from 'next/image'
import { FaLocationDot } from "react-icons/fa6";
import { FaCaretDown, FaSearch } from "react-icons/fa"
import { BsCart2 } from "react-icons/bs";
import Navbar2 from './Navbar2';

import ReactCountryFlag from "react-country-flag";


const Navbar = () => {
  

  

  return (
    <div className='w-screen flex flex-col '>
      {/*navbar1 */}    
     <nav className='bg-[#0f1111] w-screen  text-white flex justify-between items-center px-10 py-0  '>
      
      
        <Image src={amazon} alt="Amazon Logo" className="w-20 h-16 relative -bottom-1 " />
       
      
      <button className="flex items-end gap-2">
        <FaLocationDot className="h-9 w-5" />
        <div className= "flex flex-col items-start leading-none">

          <p className="text-white text-sm my-0 opacity-80">Deliver to New delhi 1100002</p>
          <p className="text-white  my-0 font-bold">Update Location</p>
        </div>
      </button>
      {/*search button*/}
      <div className="flex flex-row focus-within:ring-3  focus-within:ring-orange-400 rounded-md ">
        <button className="flex gap-1 items-center p-1.5 bg-gray-200 rounded-l-sm">
          
            
          <p className=" text-gray-700">All</p>
          <FaCaretDown  className="text-gray-700"/>

        </button>
        <input type="text" placeholder='Search Amazon.in' className="bg-white text-gray-700 placeholder:text-gray-500  focus:outline-none   pl-3 w-90" />
        <button className=" flex items-center p-3 bg-orange-400 rounded-r-sm">
          <FaSearch />
        </button>
      </div>
      {/*flags*/}
      <button className= "flex items-center gap-1">

       <ReactCountryFlag countryCode="IN" svg  style={{width:"29px" , height:"20px"}}/>
       <div className="flex items-center mx-0">
        <p>EN</p>
        <FaCaretDown />
       </div>
       
        
      </button>
      {/*sign in*/}
      <button className="flex flex-col items-start leading-none">
        <p className="text-white opacity-90 text-sm my-0">Hello , sign in</p>
        <div className = "flex mx-0">
          <p className="text-white font-bold ">Account & Lists </p>
          <FaCaretDown />
        </div>
        
      </button>
      {/*returns & orders*/}
      <button className="flex flex-col items-start leading-none">
        <p className="text-white opacity-90 text-sm my-0">Returns</p>
        <p className="text-white font-bold "> & Orders</p>
      </button>
      {/*cart*/}
      <button className="flex items-end gap-1 ">
        <BsCart2 style={{ color: 'white' , width: '35px', height: '35px' }} />
        <p className="font-bold text-white text-xl relative -bottom-1">Cart</p>
      </button>
     
    </nav>
    <Navbar2 />
    </div>
  )
}

export default Navbar
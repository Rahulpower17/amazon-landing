"use client";
import React from 'react'
import suits from '../../public/suits-offer.jpg'
import cover from '../../public/PC-Hero_3000x1200._CB782932305_.jpg'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MdKeyboardArrowLeft } from "react-icons/md";
import {useState} from 'react'

import Image from 'next/image'
import HeroCard from './HeroCard';
interface tempelate{

  title:string;
  images : string[];
  endTitle: string
}
const HeroSection = () => {
  const images = [cover, suits];

  const [currentImage, setCurrentImage] = useState(0);
  function nextSlide(){
    setCurrentImage((prev : number) => (prev+1)%images.length)
  }

  function prevSlide(){
    setCurrentImage((prev:number) => prev ==0 ? images.length-1 : prev-1)
  }
  const obj1 : tempelate = {
    title : "Appliances for your home | Up to 55% off",
    images : ["https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08RDL6H79._SY116_CB667322346_.jpg"  , "https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08345R1ZW._SY116_CB667322346_.jpg" ,"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B07G5J5FYP._SY116_CB667322346_.jpg"  , "https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/186x116---wm._SY116_CB667322346_.jpg"],
    endTitle : "See more",
  }

  return (
    <div className='relative bg-linear-to-b from-gray-700 to-white h-screen '>
      
      <Image src={images[currentImage]} alt="Cover Image" className="w-screen object-fill" />
      <MdKeyboardArrowLeft onClick={prevSlide} className='absolute bottom-100 -left-1 h-25 w-25'/>
      <MdOutlineKeyboardArrowRight onClick={nextSlide} className='absolute bottom-100 right-1 h-25 w-25' />
      
      <div className=' flex top-60 pl-2.5 flex-wrap absolute w-full gap-9'>
        <HeroCard data={obj1}/>
        <HeroCard data={obj1}/>
        <HeroCard data={obj1}/>
        <HeroCard data={obj1}/>
      </div>

    

    </div>
  )
}

export default HeroSection
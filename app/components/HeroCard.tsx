import React from 'react'
import Image from 'next/image'
interface tempelate{

  title:string;
  images : string[];
  endTitle: string
}

interface props{
 data: tempelate;
};
const HeroCard = ({data}:props) => {
  return (
    <div className='w-72 h-85 bg-white py-4 px-5 '>
      <h2 className='text-black font-bold text-xl justify-text text mb-4'>{data.title}</h2>
      <div className='w-full flex flex-wrap justify-between   '>
        {
        data.images.map((arr , index) => 
          <Image src={arr} alt='' width={110} height={170} className='mb-6'/>
        
        )
      }
      
      </div>
      

     <h3 className='text-blue-600 cursor-pointer'>{data.endTitle}</h3>
    </div>
  )
}

export default HeroCard
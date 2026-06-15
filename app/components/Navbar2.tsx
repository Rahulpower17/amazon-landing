import React from 'react'

const Navbar2 = () => {
  return (
    <div className='bg-[#1b2635] w-screen text-white flex items-center justify-between px-10  '>
      <button className=' font-semibold hover:border-2 rounded-sm py-2.5 px-1 cursor-pointer'>
        <p>Kitchen Items</p>
      </button>
      <button className=' font-semibold hover:border-2 rounded-sm py-2.5 px-1 cursor-pointer'>
        <p>Home Appliances</p>
      </button>
      <button className=' font-semibold hover:border-2 rounded-sm py-2.5 px-1 cursor-pointer'>
        <p>Electronics</p>
      </button>
      <button className=' font-semibold hover:border-2 rounded-sm py-2.5 px-1 cursor-pointer'>
        <p>Watches</p>
      </button>
      <button className=' font-semibold hover:border-2 rounded-sm py-2.5 px-1 cursor-pointer'>
        <p>Decoration Stuff</p>
      </button>
      <button className=' font-semibold hover:border-2 rounded-sm py-2.5 px-1 cursor-pointer'>
        <p>Best Deals</p>
      </button>
      
    </div>
  )
}

export default Navbar2
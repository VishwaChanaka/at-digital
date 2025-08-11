import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);

  return (
    <div className='flex bg-[rgb(79,70,229)] items-center justify-between text-sm py-4 text-white'>
      <img className='w-44 cursor-pointer lg:ml-8 md:ml-6 sm:ml-0 mr-auto' src={assets.logo} alt="" />
      <ul className='hidden md:flex items-start gap-8 mr-20 font-normal'>
        <li className='cursor-pointer py-1 hover:scale-105 transition-all duration-300'>SERVICES</li>
        <li className='cursor-pointer py-1 hover:scale-105 transition-all duration-300'>ABOUT US</li>
        <li className='cursor-pointer py-1 hover:scale-105 transition-all duration-300'>CONTACT US</li>
        <li className='cursor-pointer py-1 hover:scale-105 transition-all duration-300'>CAREERS</li>
      </ul>
      <img onClick={()=>setShowMenu(true)} className='w-6 md:hidden cursor-pointer mr-8 sm:mr-6' src={assets.menu_icon} alt="" />
      <div className={`${showMenu ? 'fixed w-full h-full' : 'h-0 w-0'} md:hidden right-0 top-0 border-0 z-20 overflow-hidden bg-white transition-all`}>
        <img className='w-7 justify-self-end cursor-pointer mt-3 mr-3' onClick={()=>setShowMenu(false)} src={assets.cross_icon} alt="" />
          
        <ul className='flex flex-col gap-2 px-5 text-lg font-normal text-black'>
           <p className='py-2 mb-4 rounded inline-block cursor-pointer'>HOME</p>
           <p className='py-2 mb-4 rounded inline-block cursor-pointer'>SERVICES</p>
           <p className='py-2 mb-4 rounded inline-block cursor-pointer'>ABOUT US</p>
           <p className='py-2 mb-4 rounded inline-block cursor-pointer'>CONTACT US</p>
           <p className='py-2 rounded inline-block cursor-pointer'>CAREERS</p>
        </ul>
      </div>
    </div>
  )
}

export default Navbar

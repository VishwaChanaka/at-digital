import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='bg-[#4f46e5] text-white'>
      <div className='mx-10 flex flex-col gap-14 my-10 mt-40 text-sm sm:grid grid-cols-[3fr_1fr_1fr]'>
        <div className='mt-10'>
            <img className='w-70 mb-5 cursor-pointer' src={assets.logo} alt=''/>
            <p className='ml-4 md:w-2/3 leading-6'>Your goal is our target. Not anything in between. We use online marketing platforms and tools to achive single objective - your business results.</p>
        </div>

        <div className='mt-10'>
            <p className='text-xl font-medium mb-5'>Our Technologies</p>
            <ul className='flex flex-col gap-2'>
                <li>ReactJS</li>
                <li>Gatsby</li>
                <li>NextJS</li>
                <li>NodeJS</li>
            </ul>
        </div>

        <div className='mt-10'>
            <p className='text-xl font-medium mb-5'>Our Services</p>
            <ul className='flex flex-col gap-2'>
                <li>Social Media Marketing</li>
                <li>Web & Mobil App Development</li>
                <li>Data & Analytics</li>
            </ul>
        </div>
      </div>
      <div>
        <hr className='border-t-1'/>
        <p className='py-3 text-sm text-center font-semibold'>Privacy Policy | Terms &Conditions</p>
      </div>
    </div>
  )
}

export default Footer

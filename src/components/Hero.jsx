import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <div className=''>
      <img className='w-full h-auto' src={assets.hero_img} alt="" />
      <div className='p-10 bg-gradient-to-r from-[#1cbddd] to-[#78bf91]'>
        <p className='text-3xl font-bold'>We Crush Your Competitors, Goals And Sales Records - Without The B.S.</p>
        <button className='bg-[#f28d35] px-3 py-2 rounded'>GET FREE CONSULTATION</button>
      </div>
    </div>
  )
}

export default Hero

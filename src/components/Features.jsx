import React from 'react'
import { assets } from '../assets/assets'

const Features = () => {
  return (
    <div className='mx-10'>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 text-sm lg:mx-48 md:mx-12'>

        
          <img className='w-full max-w-[360px]' src={assets.img_1} alt="" />
        

        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='flex items-center gap-2 text-2xl font-medium text-[#4f46e5]'>
            Web & Mobile App Development
          </p>
          
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3 w-auto'>
              Your web and mobile Apps are pieces of the puzzle to grow your business. We use frameworks which tailor content and engagement methods to respond to different intents shown by your potential customers who interact with your business online.
            </p>
          
          <button className='bg-[#f28d35] px-3 py-2 rounded'>LEARN MORE</button>

        </div>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm lg:mx-48 md:mx-12'>

        <img className='w-full max-w-[360px] md:hidden' src={assets.img_2} alt="" />

        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='flex items-center gap-2 text-2xl font-medium text-[#4f46e5]'>
            Digital Strategy Consulting
          </p>
          
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3 w-auto'>
              Your digital strategy should complement the overall marketing strategy of the company. In online marketing, each component will never work in isolation and every business needs a different mix. We provide a clear concept and strategic overview to find the most efficient model for your business.
            </p>
          
          <button className='bg-[#f28d35] px-3 py-2 rounded'>LEARN MORE</button>

        </div>
        
          <img className='w-full max-w-[360px] hidden md:block' src={assets.img_2} alt="" />
        
      </div>

    </div>
  )
}

export default Features

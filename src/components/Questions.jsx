import React, { useState } from 'react'

const Questions = () => {

      const [openIndex1, setOpenIndex1] = useState(null);
      const [openIndex2, setOpenIndex2] = useState(null);
      const [openIndex3, setOpenIndex3] = useState(null);

    
      const toggleAccordion1 = (index) => {
        setOpenIndex1(openIndex1 === index ? null : index);
      };

      const toggleAccordion2 = (index) => {
        setOpenIndex2(openIndex2 === index ? null : index);
      };

      const toggleAccordion3 = (index) => {
        setOpenIndex3(openIndex3 === index ? null : index);
      };

  return (
    <div className={`mx-10 lg:mx-36`}>
    <div className='text-center mb-10'>
      <p className='font-medium text-[#4f46e5] text-2xl'>Frequently asked questions</p>
    </div>
    <div className="mx-auto my-6 border border-gray-200 rounded-lg divide-y">
      
      <div>
        <div
          
          className="w-full flex justify-between items-center p-3 text-left bg-gray-100"
        >
          <p className="text-[#4f46e5] font-medium">
            Lorem ipsum dolor sit amet consectetur. Leo at sit eu libero?
          </p>
          {
            openIndex1 === 0
            ? <span onClick={() => toggleAccordion1(0)}
            className={`transform transition-transform duration-300 font-normal text-3xl`}
          >
            -
          </span>
          : <span onClick={() => toggleAccordion1(0)}
            className={`transform transition-transform duration-300 font-normal text-3xl`}
          >
            +
          </span>
          }
        </div>
        {openIndex1 === 0 && (
          <div className="p-3 pt-0 bg-gray-100 text-gray-700">
            Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum.
            Elementum ultrices nulla faucibus odio est sed aliquam. Sapien massa morbi
            risus sagittis tortor integer.
          </div>
        )}
      </div>
    </div>
    <div className="mx-auto my-6 border border-gray-200 rounded-lg divide-y">
      
      <div>
        <div
          
          className="w-full flex justify-between items-center p-3 text-left bg-gray-100"
        >
          <p className="text-[#4f46e5] font-medium">
            Lorem ipsum dolor sit amet consectetur. Leo at sit eu libero?
          </p>
          {
            openIndex2 === 0
            ? <span onClick={() => toggleAccordion2(0)}
            className={`transform transition-transform duration-300 font-normal text-3xl`}
          >
            -
          </span>
          : <span onClick={() => toggleAccordion2(0)}
            className={`transform transition-transform duration-300 font-normal text-3xl`}
          >
            +
          </span>
          }
        </div>
        {openIndex2 === 0 && (
          <div className="p-3 pt-0 bg-gray-100 text-gray-700">
            Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum.
            Elementum ultrices nulla faucibus odio est sed aliquam. Sapien massa morbi
            risus sagittis tortor integer.
          </div>
        )}
      </div>
    </div>
    <div className="mx-auto my-6 border border-gray-200 rounded-lg divide-y">
      
      <div>
        <div
          
          className="w-full flex justify-between items-center p-3 text-left bg-gray-100"
        >
          <p className="text-[#4f46e5] font-medium">
            Lorem ipsum dolor sit amet consectetur. Leo at sit eu libero?
          </p>
          {
            openIndex3 === 0
            ? <span onClick={() => toggleAccordion3(0)}
            className={`transform transition-transform duration-300 font-normal text-3xl`}
          >
            -
          </span>
          : <span onClick={() => toggleAccordion3(0)}
            className={`transform transition-transform duration-300 font-normal text-3xl`}
          >
            +
          </span>
          }
        </div>
        {openIndex3 === 0 && (
          <div className="p-3 pt-0 bg-gray-100 text-gray-700">
            Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum.
            Elementum ultrices nulla faucibus odio est sed aliquam. Sapien massa morbi
            risus sagittis tortor integer.
          </div>
        )}
      </div>
    </div>
    </div>
  )
}

export default Questions

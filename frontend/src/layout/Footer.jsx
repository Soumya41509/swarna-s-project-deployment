import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            <div>
                <img src={assets.logo} alt="" className='mb-5 w-40'/>
                <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit tempora sint temporibus molestias voluptatem accusantium. Quibusdam aperiam inventore magnam facere. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente, ratione.</p>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+92-34567890</li>
                    <li>docease@gmail.com</li>
                </ul>
            </div>
        </div>
        <div>
            <hr className='text-gray-400'/>
            <p className='py-5 text-sm text-center'>Copyright 2026@DocEase - All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer
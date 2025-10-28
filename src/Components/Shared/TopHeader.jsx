import React from 'react';
import { FaFacebookF, FaInstagram, FaTelegram, FaYoutube } from "react-icons/fa";

const TopHeader = () => {
    return (
        <div className='bg-gradient-to-tr from-[#5885fd] to-[#fe5672] py-1 text-white '>
            <div className='flex items-center lg:justify-between justify-center container mx-auto px-24'>
                <div className='gap-6 flex'>
               <FaFacebookF />
               <FaYoutube></FaYoutube>
               <FaInstagram></FaInstagram>
               <FaTelegram></FaTelegram>
               
                </div>
               <div className='hidden lg:block'>
                 <div className='flex gap-6'>
                    <p>About Us</p>
                    <p>Contact Us</p>
                    <p>Success Us</p>
                </div>
               </div>
            </div>
        </div>
    );
};

export default TopHeader;
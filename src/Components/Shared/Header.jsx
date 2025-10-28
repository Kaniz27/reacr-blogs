import React, { useState } from "react";
import logo from "../../assets/log.jpg";
import { FaSearch, FaShoppingCart, FaTelegram } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="shadow-2xl py-3 relative">
      <div className="container mx-auto flex items-center justify-between px-6 lg:px-10">
        {/* Left side - Logo */}
        <div>
          <img className="w-32 md:w-36" src={logo} alt="Logo" />
        </div>

        {/* Right side - Menu + Button (hidden on mobile) */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex gap-8 font-medium">
            <p className="cursor-pointer hover:text-[#fb5875]">Home</p>
            <p className="cursor-pointer hover:text-[#fb5875]">Success Story</p>
            <p className="cursor-pointer hover:text-[#fb5875]">About</p>
            <p className="cursor-pointer hover:text-[#fb5875]">Blog</p>
            <p className="cursor-pointer hover:text-[#fb5875]">Contact</p>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 text-white bg-[#fb5875] py-1 px-3 rounded-md font-semibold cursor-pointer hover:bg-[#ff6a85]">
              <FaTelegram />
              <p>Join Now</p>
            </div>
            <div className="flex gap-3 text-xl cursor-pointer">
              <FaSearch />
              <FaShoppingCart />
            </div>
          </div>
        </div>

        {/* Mobile menu icon */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? <IoClose /> : <CiMenuBurger />}
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg p-5 z-50 animate-fade-in">
          <div className="flex flex-col items-center gap-4 font-medium">
            <p>Home</p>
            <p>Success Story</p>
            <p>About</p>
            <p>Blog</p>
            <p>Contact</p>

            <div className="flex flex-col items-center gap-4 mt-3">
              <div className="flex items-center gap-2 text-white bg-[#fb5875] py-1 px-3 rounded-md font-semibold">
                <FaTelegram />
                <p>Join Now</p>
              </div>
              <div className="flex gap-5 text-xl">
                <FaSearch />
                <FaShoppingCart />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;

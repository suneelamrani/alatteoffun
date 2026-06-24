import Link from "next/link";
import React from "react";
import { FaPhone, FaArrowRight } from "react-icons/fa";

const Header = () => {
  return (
    <div>
      <div className="bg-[#F5F0E8] py-2.5 px-7.5">
        <p className="text-center text-xs font-semibold text-[#333]">
          We're open 7 days a week. See our
          <a href="https://ojasplaycafe.co.uk/play-sessions/" className="underline">
            session times
          </a>
          . Booking essential!
        </p>
      </div>

      <header className="bg-[#7BAE74] py-4.5 px-7.5">
        <div className="max-w-300 mx-auto w-full flex justify-between items-center md:px-4">
          <button className="w-6.25 h-6.25 flex flex-col cursor-pointer gap-1">
            <div className="bg-white rounded-[20px] h-0.75 w-full"></div>
            <div className="bg-white rounded-[20px] h-0.75 w-full"></div>
            <div className="bg-white rounded-[20px] h-0.75 w-full"></div>
          </button>

          <Link href="/">
            <img
              src="/assets/logo.png"
              alt="Alatteoffun Cafe Logo"
              className="h-14"
            />
          </Link>

          <div className="flex items-center gap-7.5">
            <FaPhone size={26} className="text-white" />

            <Link
              href="#"
              className="text-[#27500A] text-lg leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full hidden md:flex items-center py-3.75 px-7.25 transition-transform duration-200 hover:scale-105"
            >
              Book Now <FaArrowRight className="ml-2.5" />
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
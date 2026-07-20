"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaPhone, FaArrowRight } from "react-icons/fa";

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <div className="bg-[#F5F0E8] py-2.5 px-7.5">
        <p className="text-center text-xs font-semibold text-[#333]">
          We're open 7 days a week. Walk-ins are available! See our{" "}
          <Link href="#" className="underline">
            session times{" "}
          </Link>
          . Booking essential!
        </p>
      </div>

      <header className="bg-[#7BAE74] py-4.5 px-7.5">
        <div className="max-w-300 mx-auto w-full flex justify-between items-center md:px-4">
          <button
            className="w-6.25 h-6.25 flex flex-col cursor-pointer gap-1"
            onClick={() => setIsSidebarOpen(true)}
          >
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
              href="https://alatteoffun.touchtakeaway.net/"
              className="text-[#27500A] text-lg leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full hidden md:flex items-center py-3.75 px-7.25 transition-transform duration-200 hover:scale-105"
            >
              Book Now <FaArrowRight className="ml-2.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-64 bg-white z-50 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} shadow-lg`}>
        <div className="p-6 flex flex-col h-full">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="self-end text-3xl text-gray-500 hover:text-gray-800 mb-8 leading-none cursor-pointer"
          >
            &times;
          </button>

          <nav className="flex flex-col gap-4 text-lg font-semibold text-[#7BAE74]">
            <Link href="/" onClick={() => setIsSidebarOpen(false)} className="hover:text-[#42928d] transition-colors">Home</Link>
            <Link href="/about" onClick={() => setIsSidebarOpen(false)} className="hover:text-[#42928d] transition-colors">About</Link>
            <Link href="/faq" onClick={() => setIsSidebarOpen(false)} className="hover:text-[#42928d] transition-colors">FAQ</Link>
            <Link href="/contact" onClick={() => setIsSidebarOpen(false)} className="hover:text-[#42928d] transition-colors">Contact</Link>
            <Link href="/play-sessions" onClick={() => setIsSidebarOpen(false)} className="hover:text-[#42928d] transition-colors">Play Sessions</Link>
            <Link href="/party-time" onClick={() => setIsSidebarOpen(false)} className="hover:text-[#42928d] transition-colors">Party Time</Link>
            <Link href="/cafe" onClick={() => setIsSidebarOpen(false)} className="hover:text-[#42928d] transition-colors">Café</Link>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Header;

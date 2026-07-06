import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Café | Alatteoffun Play Café",
  description: "Relax in our stylish yet cosy café with freshly brewed coffee and delicious cakes.",
};

export default function CafePage() {
  return (
    <>
      <Header />

      <section className="bg-[#FDEBD9] pt-10 md:pt-2 px-7.5 relative overflow-hidden">
        <div className="max-w-300 lg:px-7 mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10">

          <div className="w-full md:w-[45%] mb-12 md:mb-0 md:pr-10 md:-mt-20">
            <h1 className="text-5xl md:text-[90px] leading-[0.9] text-[#7BAE74] font-normal uppercase tracking-[0.01em] mb-4">
              CAFÉ
            </h1>

            <img src="/assets/hero-swiggle.png" alt="squiggly line" className="h-4 md:h-5.5 mb-8" />

            <p className="text-[#7BAE74]/80 text-base md:text-lg font-medium max-w-2xl leading-[1.4]">
              Alatteoffun Café offers great coffee and delicious cakes while watching the kids explore and play!
            </p>
          </div>

          <div className="w-full md:w-[55%] flex justify-center md:justify-end relative">
            {/* Image */}
            <div className="relative z-10">
              <img
                src="/assets/cafe-hero.png"
                alt="Cafe Hero"
                className="w-[250px] md:w-[420px] h-[250px] md:h-[420px] object-contain"

              />
            </div>
          </div>

        </div>
      </section>

      <div className="relative bg-transparent left-0 w-full z-20 -mt-14 md:-mt-24">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full h-9 md:h-auto fill-[#FEFDFD]"
        >
          <path d="M0,90v-15.8C76.8,67.1,147.9,40.7,208.6,0c71.6,48.1,157.7,76.1,250.5,76.1S638,48.1,709.5,0c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c60.7,40.7,131.9,67.1,208.6,74.2v15.8H0Z" />
        </svg>
      </div>

      <div className="bg-[#FEFDFD] w-full pb-20 md:pb-24 px-7.5 relative z-20 -mt-3 md:-mt-0">

        {/* Intro Text Section */}
        <section className="max-w-200 mx-auto pt-16 md:pt-24 pb-16 text-center">
          <h2 className="text-[30px] md:text-[45px] leading-[1.1] text-[#f0c4de] md:text-[#e0a8c6] font-normal uppercase tracking-wide mb-8">
            SAVOUR A PEACEFUL MOMENT IN OUR STYLISH YET COSY CAFÉ WHILE ENJOYING FRESHLY BREWED COFFEE AND DELICIOUS CAKES
          </h2>
          <img src="/assets/hero-swiggle.png" alt="squiggly line" className="h-3 md:h-4 mx-auto mb-10" />
          <p className="text-[#7BAE74] text-lg md:text-[22px] font-bold tracking-wide uppercase leading-[1.6] mb-8">
            WHILE THE KIDS ARE EXPLORING, YOU CAN CATCH UP WITH FRIENDS, MAKE NEW CONNECTIONS IN THE COMMUNITY.
          </p>
          <p className="text-[#333] text-xs md:text-sm font-semibold max-w-4xl mx-auto leading-relaxed">
            Please note: For the safety of our guests and staff, we only take online bookings and do not handle cash in our café. This helps us maintain a secure environment for everyone. Thank you for your understanding, and we can't wait to welcome you soon.
          </p>
        </section>

        {/* Menu Banner Section */}
        <section className="max-w-300 mx-auto w-full">
          <div className="bg-[#e9f1fa] rounded-[30px] md:rounded-[50px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">

            <div className="w-full md:w-2/3 z-10 mb-8 md:mb-0 text-center md:text-left">
              <h3 className="text-[40px] md:text-[55px] leading-[1] text-[#7BAE74] font-normal uppercase tracking-wide mb-2">
                OUR CAFÉ MENU
              </h3>
              <p className="text-[#7BAE74] text-base md:text-lg font-medium">
                Take a look at our menu.
              </p>
            </div>

            <div className="w-full md:w-1/3 flex justify-center md:justify-end z-10">
              <Link href="#" className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full inline-flex items-center py-3.5 px-7 transition-transform duration-200 hover:scale-105 shadow-sm">
                See Menu <FaArrowRight className="ml-2.5" />
              </Link>
            </div>

            {/* Background decorations for banner */}
            <div className="absolute left-0 bottom-0 w-64 h-64 bg-white opacity-40 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2 z-0"></div>
          </div>
        </section>

      </div>

      <div className="w-full bg-[#7BAE74] relative z-20 -mt-0 md:-mt-12">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#FEFDFD" d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z" />
        </svg>
      </div>

      <Footer />
    </>
  );
}

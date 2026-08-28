import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import JoinTheFun from "../components/JoinTheFun";

export const metadata = {
  title: "Play Sessions | Alatteoffun Play Café",
  description: "View our play session times and prices.",
};

export default function PlaySessionsPage() {
  return (
    <>
      <Header />

      <section className="bg-[#E5EFF8] pt-10 md:pt-2 px-7.5 relative overflow-hidden">
        <div className="max-w-300 lg:px-7 mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="w-full md:w-[45%] mb-12 md:mb-0 md:pr-10 md:-mt-20">
            <h1 className="text-5xl md:text-[80px] leading-[0.9] text-[#7BAE74] font-normal uppercase tracking-[0.01em] mb-4">
              PLAY SESSIONS
            </h1>

            <img
              src="/assets/hero-swiggle.png"
              alt="squiggly line"
              className="h-4 md:h-5.5 mb-8"
            />

            <p className="text-[#7BAE74]/80 text-lg md:text-[22px] font-medium max-w-md leading-[1.4]">
              Make your child's day truly memorable at Alatteoffun Play Café!
            </p>
          </div>

          <div className="w-full md:w-[55%] flex justify-center md:justify-end relative">
            {/* Image */}
            <div className="relative z-10">
              <img
                src="/assets/play-sessions-hero.jfif"
                alt="Play sessions Hero"
                className="w-[250px] md:w-[420px] h-[250px] md:h-[420px] object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="relative bg-transparent left-0 w-full z-20 -mt-11 md:-mt-24">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full h-9 md:h-auto fill-[#FEFDFD]"
        >
          <path d="M0,90v-15.8C76.8,67.1,147.9,40.7,208.6,0c71.6,48.1,157.7,76.1,250.5,76.1S638,48.1,709.5,0c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c60.7,40.7,131.9,67.1,208.6,74.2v15.8H0Z" />
        </svg>
      </div>

      <div className="bg-[#FEFDFD] w-full md:pb-10 px-7.5 relative -top-3">
        <section className="max-w-300 mx-auto pt-16 md:pt-24 pb-16 text-center">
          <h2 className="text-[28px] md:text-[45px] leading-[1.1] text-[#b5d2f0] font-normal uppercase tracking-wide mb-8 max-w-4xl mx-auto">
            AT ALATTEOFFUN PLAY CAFÉ, OUR DAILY PLAY SESSIONS OFFER THE PERFECT
            BLEND OF EXCITEMENT AND COMFORT FOR YOUR LITTLE ONES.
          </h2>
          <img
            src="/assets/hero-swiggle.png"
            alt="squiggly line"
            className="h-3 md:h-4 mx-auto mb-10"
          />

          <h3 className="text-[#7BAE74] text-lg md:text-xl max-w-2xl mx-auto font-bold tracking-wide uppercase leading-[1.6] mb-8">
            AT ALATTEOFFUN PLAY CAFÉ, WE OFFER A VARIETY OF PLAY SESSIONS
            TAILORED TO MEET YOUR NEEDS
          </h3>

          <Link
            href="https://alatteoffun.touchtakeaway.net/"
            className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full inline-flex items-center py-3.5 px-8 transition-transform duration-200 hover:scale-105 shadow-sm mx-auto"
          >
            Book now <FaArrowRight className="ml-2.5" />
          </Link>
        </section>

        <section className="max-w-300 mx-auto w-full mb-20 md:mb-28">
          <h3 className="text-[32px] md:text-[45px] leading-[1] text-[#7BAE74] font-normal uppercase tracking-wide mb-8 md:mb-12">
            OPENING HOURS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Weekdays */}
            <div className="bg-[#e9f1fa] rounded-3xl p-8 shadow-sm">
              <h4 className="text-[#7BAE74] text-xl md:text-2xl font-bold uppercase mb-6">
                WEEKDAYS
              </h4>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[#333] font-bold text-sm md:text-base">
                  Open
                </span>
                <span className="text-[#333] font-medium text-sm md:text-base">
                  9:00 AM
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#333] font-bold text-sm md:text-base">
                  Close
                </span>
                <span className="text-[#333] font-medium text-sm md:text-base">
                  5:30 PM
                </span>
              </div>
            </div>

            {/* Saturday */}
            <div className="bg-[#F5F0E8] rounded-3xl p-8 shadow-sm">
              <h4 className="text-[#7BAE74] text-xl md:text-2xl font-bold uppercase mb-6">
                SATURDAY
              </h4>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[#333] font-bold text-sm md:text-base">
                  Open
                </span>
                <span className="text-[#333] font-medium text-sm md:text-base">
                  9:00 AM
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#333] font-bold text-sm md:text-base">
                  Close
                </span>
                <span className="text-[#333] font-medium text-sm md:text-base">
                  3:30 PM
                </span>
              </div>
            </div>

            {/* Sunday */}
            <div className="bg-[#FDEBD9] rounded-3xl p-8 shadow-sm">
              <h4 className="text-[#7BAE74] text-xl md:text-2xl font-bold uppercase mb-6">
                SUNDAY
              </h4>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[#333] font-bold text-sm md:text-base">
                  Open
                </span>
                <span className="text-[#333] font-medium text-sm md:text-base">
                  9:00 AM
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#333] font-bold text-sm md:text-base">
                  Close
                </span>
                <span className="text-[#333] font-medium text-sm md:text-base">
                  3:30 PM
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-300 mx-auto w-full mb-20 md:mb-32">
          <h3 className="text-[32px] md:text-[45px] leading-[1] text-[#7BAE74] font-normal uppercase tracking-wide mb-8 md:mb-12">
            PRICES FOR ENTRY
          </h3>

          <div className="bg-[#dcebd7] rounded-[30px] p-6 md:p-10 shadow-sm">
            <ul className="divide-y divide-[#7BAE74]/30">
              <li className="flex justify-between items-center py-4 md:py-5">
                <span className="text-[#333] font-medium text-sm md:text-lg">
                  1 adult 1 child
                </span>
                <span className="text-[#333] font-bold text-base md:text-xl">
                  £7.00
                </span>
              </li>
              <li className="flex justify-between items-center py-4 md:py-5">
                <span className="text-[#333] font-medium text-sm md:text-lg">
                  Extra adult
                </span>
                <span className="text-[#333] font-bold text-base md:text-xl">
                  £3.00
                </span>
              </li>
              <li className="flex justify-between items-center py-4 md:py-5">
                <span className="text-[#333] font-medium text-sm md:text-lg">
                  Extra child
                </span>
                <span className="text-[#333] font-bold text-base md:text-xl">
                  £4.00
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>

      <section className="bg-[#F5F0E8] pb-20">
        <div className="w-full bg-[#F5F0E8] relative z-20 -mt-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1920 90.1"
            className="w-full h-auto block"
            preserveAspectRatio="none"
          >
            <path
              fill="#FEFDFD"
              d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z"
            />
          </svg>
        </div>

        <JoinTheFun />

        <section className="max-w-300 mx-auto w-full px-7">
          <div className="bg-[#f0c4de] rounded-[30px] md:rounded-[50px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
            <div className="w-full md:w-2/3 z-10 mb-8 md:mb-0 text-center md:text-left">
              <h3 className="text-[35px] md:text-[50px] leading-[1.1] text-[#7BAE74] font-normal uppercase tracking-wide mb-4">
                CELEBRATE WITH US
              </h3>
              <p className="text-[#333] text-sm md:text-base font-medium max-w-lg">
                Make your child's birthday and other special milestones
                unforgettable by celebrating with us.
              </p>
            </div>

            <div className="w-full md:w-1/3 flex justify-center md:justify-end z-10">
              <Link
                href="https://alatteoffun.touchtakeaway.net/"
                className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#F5F0E8] rounded-full inline-flex items-center py-3.5 px-7 transition-transform duration-200 hover:scale-105 shadow-sm"
              >
                Party time <FaArrowRight className="ml-2.5" />
              </Link>
            </div>
          </div>
        </section>
      </section>

      {/* Down-pointing wave transition from Body (#FEFDFD) to Footer (#7BAE74) */}
      <div className="w-full bg-[#7BAE74] relative z-20">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full h-auto block"
          preserveAspectRatio="none"
        >
          <path
            fill="#F5F0E8"
            d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z"
          />
        </svg>
      </div>

      <Footer />
    </>
  );
}

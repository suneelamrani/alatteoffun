import React from "react";
import Link from "next/link";
import { FaArrowRight, FaCheck, FaRegCheckCircle } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PartyAccordion from "../components/PartyAccordion";
import PriceBadge from "../components/PriceBadge";

export const metadata = {
  title: "Party Time | Alatteoffun Play Café",
  description: "Celebrate your child's special day with our exclusive party packages.",
};

export default function PartyTimePage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-[#F6E4F2] pt-10 md:pt-2 px-7.5 overflow-hidden">
        <div className="max-w-300 lg:px-7 mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10">

          <div className="w-full md:w-[45%] mb-12 md:mb-0 md:-mt-20">
            <h1 className="text-5xl md:text-[80px] leading-[0.9] text-[#7BAE74] font-normal uppercase tracking-[0.01em] mb-4">
              PARTY TIME!
            </h1>

            <img src="/assets/hero-swiggle.png" alt="squiggly line" className="h-4 md:h-5.5 mb-8" />

            <p className="text-[#7BAE74]/80 text-lg md:text-[22px] font-medium max-w-md leading-[1.4]">
              Make your child's special day truly memorable at Alatteoffun Play Café!
            </p>
          </div>

          <div className="w-full md:w-[55%] flex justify-center md:justify-end z-10">
            {/* Image */}
            <div className="relative z-10">
              <img
                src="/assets/party-time.png"
                alt="Party Time Hero"
                className="w-[250px] md:w-[420px] h-[250px] md:h-[420px] object-contain"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Wave transition from Hero to Body */}
      <div className="relative bg-transparent left-0 w-full z-30 -mt-11 md:-mt-28">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-9 md:h-auto fill-[#FEFDFD]">
          <path d="M0,90v-15.8C76.8,67.1,147.9,40.7,208.6,0c71.6,48.1,157.7,76.1,250.5,76.1S638,48.1,709.5,0c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c60.7,40.7,131.9,67.1,208.6,74.2v15.8H0Z" />
        </svg>
      </div>

      {/* Main Body Section */}
      <div className="bg-[#FEFDFD] w-full pb-20 md:pb-32 px-7.5 relative -top-2 z-30">
        {/* Intro Text Section */}
        <section className="max-w-300 mx-auto pt-16 md:pt-24 pb-16 text-center">
          <h2 className="text-[28px] md:text-[45px] leading-[1.1] text-[#f0c4de] font-normal uppercase tracking-wide mb-8 max-w-4xl mx-auto">
            WE OFFER EXCLUSIVE ACCESS TO OUR PLAY AREA, ENSURING A PRIVATE AND PERSONALIZED CELEBRATION FULL OF JOY AND EXCITEMENT
          </h2>
          <img src="/assets/hero-swiggle.png" alt="squiggly line" className="h-3 md:h-4 mx-auto mb-10" />

          <h3 className="text-[#7BAE74] text-xl md:text-2xl font-bold tracking-wide uppercase leading-[1.6] mb-4">
            PARTY PACKAGES
          </h3>
          <p className="text-[#333] text-sm md:text-base font-semibold mb-10">
            Capacity for all party packages is limited to 20 adults and 30 children only.
          </p>

          <h3 className="text-[#7BAE74] text-xl md:text-2xl font-bold tracking-wide uppercase leading-[1.6] mb-4">
            AVAILABILITY
          </h3>
          <div className="text-[#333] text-sm md:text-base font-semibold space-y-4 max-w-3xl mx-auto">
            <p>
              Private Party sessions are only available at 9:30 am on Saturdays, Sundays, and during school holiday weekdays.
            </p>
            <p>
              Exclusive Private Party sessions are available from 3:00 pm to 5:00 pm on Saturdays, Sundays, and during school holidays.
            </p>
            <p>
              We can't wait to host your special celebrations!
            </p>
            <p>
              Please book at least 1 month in advance to avoid disappointment. Once you select your time and package, we will call you to finalize your booking.
            </p>
          </div>
        </section>

        {/* Packages Grid */}
        <section className="max-w-300 mx-auto w-full mb-20 md:mb-28">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">

            {/* Classic Party */}
            <div className="bg-[#FDEBD9] rounded-[40px] pt-12 pb-10 px-8 shadow-sm relative flex flex-col h-full">
              <h4 className="text-[#7BAE74] text-[35px] leading-[1] font-normal uppercase mb-8 text-center">CLASSIC<br />PARTY</h4>              <ul className="space-y-4 text-[#333] font-medium text-sm md:text-base flex-grow mb-8">
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 1 hour 15 minutes exclusive hire</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    90 minutes for play<br />
                    <span className="text-xs text-gray-500">We specialise in play areas for under 5s<br />Open for everyone yet private exclusive<br />to those who have made a booking!</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Takeaway snack boxes for the children<br />
                    <span className="text-xs text-gray-500">Sandwich or bagel with crisps or fruit,<br />veggies, or even cake/cupcake option</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> Unlimited juice for children</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 20 children & 20 adults</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#D93838] mt-1 mr-3 flex-shrink-0" /> Party bags for each child</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#D93838] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Plates, napkins, and cups <br /><span className="text-xs text-gray-500">(please let us know of theme)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#D93838] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Themed balloon to take home <br /><span className="text-xs text-gray-500">(please let us know of theme)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#D93838] mt-1 mr-3 flex-shrink-0" /> Café remains open for parents</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#D93838] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Balloon arch <br /><span className="text-xs text-gray-500">See all arch colours</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#D93838] mt-1 mr-3 flex-shrink-0" /> 4ft number lights</li>
              </ul>
            </div>

            {/* Deluxe Party */}
            <div className="bg-[#e9f1fa] rounded-[40px] pt-12 pb-10 px-8 shadow-sm relative flex flex-col h-full mt-12 md:mt-0">
              <h4 className="text-[#7BAE74] text-[35px] leading-[1] font-normal uppercase mb-8 text-center">DELUXE<br />PARTY</h4>

              <ul className="space-y-4 text-[#333] font-medium text-sm md:text-base flex-grow mb-8">
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 2 hour exclusive hire</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 90 minutes of play, followed by 30 minutes for lunch</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    4 party platters <br /><span className="text-xs text-gray-500">(please let us know)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> Unlimited juice for children</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 30 children & 30 adults</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> Party bags for each child</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Plates, napkins, and cups <br /><span className="text-xs text-gray-500">(please let us know of theme)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Themed balloon to take home <br /><span className="text-xs text-gray-500">(please let us know of theme)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> Café remains open</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Balloon arch <br /><span className="text-xs text-gray-500">See all arch colours</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#D93838] mt-1 mr-3 flex-shrink-0" /> 4ft number light</li>
              </ul>
            </div>

            {/* Premium Party */}
            <div className="bg-[#F5F0E8] rounded-[40px] pt-12 pb-10 px-8 shadow-sm relative flex flex-col h-full mt-12 md:mt-0">
              <h4 className="text-[#7BAE74] text-[35px] leading-[1] font-normal uppercase mb-8 text-center">PREMIUM<br />PARTY</h4>

              <ul className="space-y-4 text-[#333] font-medium text-sm md:text-base flex-grow mb-8">
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 2 hour exclusive hire</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 90 minutes of play, followed by 30 minutes for lunch</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    6 party platters <br /><span className="text-xs text-gray-500">(please let us know)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> Unlimited juice for children</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 30 children & 30 adults</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> Party bags for each child</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Plates, napkins, and cups <br /><span className="text-xs text-gray-500">(please let us know of theme)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Themed balloon to take home <br /><span className="text-xs text-gray-500">(please let us know of theme)</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> Café remains open</li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" />
                  <div>
                    Balloon arch <br /><span className="text-xs text-gray-500">See all arch colours</span>
                  </div>
                </li>
                <li className="flex items-start"><FaRegCheckCircle className="text-[#7BAE74] mt-1 mr-3 flex-shrink-0" /> 4ft number light</li>
              </ul>
            </div>

          </div>
        </section>

        <section>
          <div className="max-w-300 w-full mx-auto md:px-3.75">
            <div
              className="rounded-[34px] overflow-hidden py-6 md:py-8.75 w-full px-5 md:px-11.25 flex flex-col md:flex-row justify-between items-start md:items-center"
              style={{
                backgroundImage: "url('/assets/book-banner-min.jpg')",
                backgroundPosition: "center center",
                backgroundSize: "cover",
              }}
            >
              <div className="max-w-157.5 w-full">
                <h2 className="text-white mb-4 text-4xl md:text-5xl leading-[0.9] font-normal uppercase tracking-[0.01em]">
                  Local Business Hire
                </h2>

                <p className="text-base text-white leading-[1.6] font-semibold">
                  Are you a local business? Get an exclusive 20% discount on venue hire!
                </p>
              </div>

              <Link
                href="https://alatteoffun.touchtakeaway.net/"
                className="text-[#27500A] text-lg leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full flex items-center py-3.75 px-7.25 transition-transform duration-200 hover:scale-105"
              >
                Book Now <FaArrowRight className="ml-2.5" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Down-pointing wave transition to Details section (#F5F0E8) */}
      <div className="w-full bg-[#F5F0E8] relative z-20 -mt-5">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#FEFDFD" d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z" />
        </svg>
      </div>

      {/* More Details Section */}
      <section className="bg-[#F5F0E8] pt-16 pb-24 px-7.5 relative z-20">
        <div className="max-w-300 mx-auto w-full md:px-3.75">
          <h2 className="text-[32px] md:text-[45px] leading-[1.1] text-[#7BAE74] font-normal uppercase tracking-wide mb-10 text-center md:text-left">
            MORE DETAILS
          </h2>
          <PartyAccordion />
        </div>
      </section>

      {/* Down-pointing wave transition to Footer (#7BAE74) */}
      <div className="w-full bg-[#7BAE74] relative z-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#F5F0E8" d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z" />
        </svg>
      </div>

      <Footer />
    </>
  );
}

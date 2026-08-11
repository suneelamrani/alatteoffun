import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className='bg-[url("/assets/hero-min.jpg")] bg-cover bg-center relative hero-min px-7.5 py-16.25 md:py-[8%]'>
      <div className="max-w-300 w-full mx-auto z-10 relative flex flex-col items-center">

        {/* Heading */}
        <h1 className="text-[#c8e6c0] text-5xl sm:text-[65px] md:text-[90px] uppercase leading-[0.9] text-center font-normal tracking-[0.01em]">
          Where little adventures <br />
          <strong className="text-[#EDE3D0] font-normal">
            meet big smiles
          </strong>
        </h1>

        {/* Swiggle */}
        <img
          src="/assets/hero-swiggle.png"
          alt="hero swiggle"
          className="my-5 md:my-7.5 md:h-5.5 h-2.5"
        />

        {/* Description */}
        <p className="max-w-146.25 w-full mx-auto text-lg md:text-2xl font-semibold text-white text-center">
          Hornchurch's only soft play café, bringing a magical and unique
          adventure space to the heart of Havering!
        </p>

        {/* Booking CTA */}
        <Link
          href="https://alatteoffun.touchtakeaway.net/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#27500A] text-xl md:text-2xl leading-[1.5em] mt-7.5 font-semibold bg-[#f0c4de] rounded-full flex items-center py-4 px-8 md:px-10 transition-transform duration-200 hover:scale-105"
        >
          Book Now
          <FaArrowRight className="ml-2.5 text-lg md:text-xl" />
        </Link>

        {/* Booking Advice */}
        <p className="mt-4 text-white text-base md:text-xl font-semibold text-center">
          Booking advisable
        </p>

      </div>

      {/* Bottom wave */}
      <div className="absolute left-0 bottom-0 w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full h-9 md:h-auto fill-[#7BAE74]"
        >
          <path d="M0,90v-15.8C76.8,67.1,147.9,40.7,208.6,0c71.6,48.1,157.7,76.1,250.5,76.1S638,48.1,709.5,0c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c60.7,40.7,131.9,67.1,208.6,74.2v15.8H0Z" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
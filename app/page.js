import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

import CardSection from "./components/CardSection";
import Header from "./components/Header";
import Hero from "./components/Hero";
import JoinTheFun from "./components/JoinTheFun";
import About from "./components/About";
import TestimonialSlider from "./components/Testimonial";



import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <Hero />

      <CardSection />

      <div className="w-full bg-[#F5F0E8]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            fill="#7BAE74"
            d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z"
          />
        </svg>
      </div>

      <JoinTheFun />

      <section className="px-7.5 w-full bg-[#F5F0E8]">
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
              <h2 className="text-white mb-4 text-5xl md:text-[60px] leading-[0.9] font-normal uppercase tracking-[0.01em]">
                Book a session
              </h2>

              <p className="text-base text-white leading-[1.6] font-semibold">
                We invite children aged 0-5 years old to explore, play, and make
                unforgettable memories in our engaging play areas.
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

      <TestimonialSlider />

      <div className="w-full bg-[#EDE3D0]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            fill="#fff"
            d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z"
          />
        </svg>
      </div>

      <About />

      <div className="w-full bg-[#7BAE74]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            fill="#EDE3D0"
            d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z"
          />
        </svg>
      </div>

      <Footer />
    </>
  );
}

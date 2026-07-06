import React from "react";
import Link from "next/link";
import { FaArrowRight, FaInstagram } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TestimonialSlider from "../components/Testimonial";

export const metadata = {
  title: "About Us | Alatteoffun Play Café",
  description: "Learn more about Alatteoffun Play Café.",
};

export default function AboutPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-[#F9BEBA]/60 pt-10 md:pt-2 px-7.5 relative overflow-hidden">
        <div className="max-w-300 lg:px-7 mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10">

          <div className="w-full md:w-[45%] mb-12 md:mb-0 md:pr-10 md:-mt-32">
            <h1 className="text-5xl md:text-[90px] leading-[0.9] text-[#7BAE74] font-normal uppercase tracking-[0.01em] mb-4">
              About Us
            </h1>

            <img src="/assets/hero-swiggle.png" alt="squiggly line" className="h-4 md:h-5.5 mb-8" />

            <p className="text-[#7BAE74]/80 text-lg md:text-xl font-medium max-w-md leading-[1.4]">
              Hornchurch's only soft play café, bringing a magical and unique adventure space to the heart of Havering!
            </p>
          </div>

          <div className="w-full md:w-[55%] flex justify-center md:justify-end relative">
            {/* Image */}
            <div className="relative z-10">
              <img
                src="/assets/about-us.png"
                alt="About Hero"
                className="w-[280px] md:w-[450px] h-auto object-contain"
              />
            </div>
          </div>

        </div>

        {/* Up-pointing wave transition */}
        <div className="absolute left-0 -bottom-3 md:bottom-20 w-full z-20">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1920 90.1"
            className="w-full h-9 md:h-auto fill-[#FEFDFD]"
          >
            <path d="M0,90v-15.8C76.8,67.1,147.9,40.7,208.6,0c71.6,48.1,157.7,76.1,250.5,76.1S638,48.1,709.5,0c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c60.7,40.7,131.9,67.1,208.6,74.2v15.8H0Z" />
          </svg>
        </div>
      </section>

      {/* Main Body Section */}
      <div className="bg-[#FEFDFD] w-full relative z-20 -top-0 md:-top-20">
        {/* Quote Section */}
        <section className="max-w-200 mx-auto px-7.5 py-16 md:py-24 text-center">
          <h2 className="text-[28px] md:text-[36px] leading-[1.2] text-[#F9BEBA]/90 font-normal uppercase tracking-wide mb-8">
            CAREFULLY DESIGNED TO CREATE A MAGICAL INDOOR SPACE WITH A TOUCH OF NATURE BENEATH YOUR LITTLE ONE'S FEET
          </h2>
          <img src="/assets/hero-swiggle.png" alt="squiggly line" className="h-3 md:h-4 mx-auto mb-10" />
          <p className="text-[#7BAE74] text-lg md:text-[22px] font-bold tracking-wide uppercase leading-[1.6]">
            "AS A MUM, I WANTED TO CREATE SOMETHING TRULY SPECIAL: A COSY, BESPOKE ENVIRONMENT WHERE CHILDREN CAN MOVE AND PLAY WITHOUT FEELING OVERCROWDED"<br /><br />
            <span className="text-[#4A7A42] text-sm md:text-base">— DIRECTOR</span>
          </p>
        </section>

        {/* Feature Sections */}
        <div className="max-w-300 mx-auto w-full px-7.5 pb-24 flex flex-col gap-y-24 md:gap-y-36">

          {/* Feature 1 */}
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
            <div className="w-full md:w-1/2 relative flex justify-center">
              <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] flex items-center justify-center relative">
                <img src="/assets/home-image-side-min.png" alt="Children 0-5" className="w-[120%] h-auto object-cover absolute top-0" />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[40px] md:text-[50px] leading-[1.05] text-[#7BAE74] font-normal uppercase tracking-wide mb-6">
                DESIGNED FOR CHILDREN AGED 0-5
              </h3>
              <p className="text-[#333] text-base md:text-[18px] font-semibold leading-[1.6] mb-8">
                Our soft play area is designed for children aged 0-5, with dedicated zones for babies and toddlers. The baby area features a cosy haven with cushioned play equipment and an exciting play structure for toddlers to go on adventures – all crafted to captivate and entertain your little ones in a gentle, nurturing setting.
              </p>
              <Link href="https://alatteoffun.touchtakeaway.net/" className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full inline-flex items-center py-3.5 px-7 transition-transform duration-200 hover:scale-105">
                Book now <FaArrowRight className="ml-2.5" />
              </Link>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20">
            <div className="w-full md:w-1/2 relative flex justify-center">
              <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] flex items-center justify-center relative">
                <img src="/assets/feature-2.png" alt="Perfect for Toddlers" className="w-[120%] h-auto object-cover absolute top-0" />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[40px] md:text-[50px] leading-[1.05] text-[#7BAE74] font-normal uppercase tracking-wide mb-6">
                PERFECT FOR TODDLERS
              </h3>
              <p className="text-[#333] text-base md:text-[18px] font-semibold leading-[1.6] mb-8">
                For toddlers, our bespoke play structure includes safe, thrilling levels, a fun bridge, and a ball pit for a sensory and active experience. They can also enjoy a track full of toys and explore the tiny town, making the perfect play for curious minds!
              </p>
              <Link href="https://alatteoffun.touchtakeaway.net/" className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full inline-flex items-center py-3.5 px-7 transition-transform duration-200 hover:scale-105">
                Book now <FaArrowRight className="ml-2.5" />
              </Link>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
            <div className="w-full md:w-1/2 relative flex justify-center">
              <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] flex items-center justify-center relative">
                <img src="/assets/feature-3.png" alt="Feeling of outdoor adventure" className="w-[120%] h-auto object-cover absolute transform rotate-3 top-[-10%]" />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[40px] md:text-[50px] leading-[1.05] text-[#7BAE74] font-normal uppercase tracking-wide mb-6">
                FEELING OF OUTDOOR ADVENTURE
              </h3>
              <p className="text-[#333] text-base md:text-[18px] font-semibold leading-[1.6] mb-8">
                Every corner of the space is adorned with vibrant green grass thoughtfully designed to evoke the feeling of an outdoor adventure, making playtimes both active and immersive.
              </p>
              <Link href="https://alatteoffun.touchtakeaway.net/" className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full inline-flex items-center py-3.5 px-7 transition-transform duration-200 hover:scale-105">
                Book now <FaArrowRight className="ml-2.5" />
              </Link>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20">
            <div className="w-full md:w-1/2 relative flex justify-center">
              <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] flex items-center justify-center relative">
                <img src="/assets/feature-4.png" alt="Parents Unwind" className="w-[120%] h-auto object-cover absolute top-0" />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[40px] md:text-[50px] leading-[1.05] text-[#7BAE74] font-normal uppercase tracking-wide mb-6">
                PARENTS, UNWIND IN OUR COSY CAFÉ
              </h3>
              <p className="text-[#333] text-base md:text-[18px] font-semibold leading-[1.6] mb-8">
                While your children are having fun, you can retreat to our cosy café. Whether you're catching up with friends or simply enjoying a moment, our selection of freshly brewed coffee and delicious treats will make your visit relaxing and enjoyable.
              </p>
              <Link href="https://alatteoffun.touchtakeaway.net/" className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full inline-flex items-center py-3.5 px-7 transition-transform duration-200 hover:scale-105">
                View café <FaArrowRight className="ml-2.5" />
              </Link>
            </div>
          </div>

          {/* Feature 5 */}
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
            <div className="w-full md:w-1/2 relative flex justify-center">
              <div className="w-[300px] h-[300px] md:w-[450px] md:h-[450px] flex items-center justify-center relative">
                <img src="/assets/feature-5.png" alt="Host Parties" className="w-[120%] h-auto object-cover absolute top-0" />
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <h3 className="text-[40px] md:text-[50px] leading-[1.05] text-[#7BAE74] font-normal uppercase tracking-wide mb-6">
                HOST PARTIES AND SPECIAL EVENTS
              </h3>
              <p className="text-[#333] text-base md:text-[18px] font-semibold leading-[1.6] mb-8">
                We also host children's birthday parties and special events, providing the perfect setting to celebrate your child's milestones with friends, family, and a lot of excitement!
              </p>
              <Link href="https://alatteoffun.touchtakeaway.net/" className="text-[#27500A] text-sm md:text-base leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full inline-flex items-center py-3.5 px-7 transition-transform duration-200 hover:scale-105">
                Party Time <FaArrowRight className="ml-2.5" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Down-pointing wave transition from white to testimonial background */}
      <div className="w-full bg-[#F5F0E8] relative z-20 mt-0 md:-mt-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#FEFDFD" d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z" />
        </svg>
      </div>

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Wave transition to footer */}
      <div className="w-full bg-[#7BAE74] relative z-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="white" d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z" />
        </svg>
      </div>

      <Footer />
    </>
  );
}

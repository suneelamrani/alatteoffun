import Link from "next/link";
import CardSection from "./components/CardSection";
import Header from "./components/Header";
import Hero from "./components/Hero";

import JoinTheFun from "./components/JoinTheFun";

import { FaArrowRight, FaInstagram } from "react-icons/fa";
import TestimonialSlider from "./components/Testimonial";
import About from "./components/About";

import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <Header />

      <Hero />

      <CardSection />

      <div className="w-full bg-[#e3edfa]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            fill="#5badb1"
            d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z"
          />
        </svg>
      </div>

      <JoinTheFun />

      <section className="px-7.5 w-full bg-[#e3edfa]">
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
              href="#"
              className="text-[#333] text-lg leading-[1.5em] font-semibold bg-[#f0c4de] rounded-full flex items-center py-3.75 px-7.25 transition-transform duration-200 hover:scale-105"
            >
              Book Now <FaArrowRight className="ml-2.5" />
            </Link>
          </div>
        </div>
      </section>

      <TestimonialSlider />

      <div className="w-full bg-[#f9e9f3]">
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

      <section className="px-7.5 py-[65px] md:py-[7%] bg-[#ffefdc]">
        <div className="md:px-3.75">
          <div className="flex items-center justify-between flex-wrap mb-9 max-w-[1170px] w-full">
            <h2 className="text-3xl md:text-[70px] lg:text-[90px] font-normal uppercase tracking-[0.01em] leading-[0.9] text-[#5badb1] mb-6">
              ojasplaycafe
            </h2>

            <Link
              href="#"
              className="text-[#333] text-lg leading-[1.5em] font-semibold w-fit bg-[#f0b5a8] rounded-full flex items-center py-3.75 px-7.25 transition-transform duration-200 hover:scale-105"
            >
              <FaInstagram className="mr-2.5" /> Instagram
            </Link>
          </div>

          <div className="mb-7.5 py-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7.5">
            <div className="rounded-[34px] overflow-hidden relative h-[375px]">
              <Link href="#">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 448 512"
                  className="w-10.5 h-12 -mt-6 -ml-5 text-white absolute left-1/2 top-1/2"
                  aria-label="Play"
                >
                  <path
                    fill="currentColor"
                    d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"
                  />
                </svg>

                <img
                  src="/assets/insta-1.webp"
                  className="w-full h-full object-cover"
                  alt="✨ Sneak Peek Alert! ✨I'm so excited to share the first look at Ojas Play Café's shopfront! It's not fully complete yet, but I couldn't wait to give my amazing followers a glimpse of the dream coming to life 🙈🥰. The response from our local community has been beyond heartwarming - I truly can't believe it! I hope you love it as much as I do, and just wait until you see the inside! Our designs are coming together beautifully, and I promise it'll be worth the wait! Can't wait to welcome you all soon! ❤️☕️✨😇#newpost😍 #sneakpeak #hornchurchessex #softplay #dayout"
                />
              </Link>
            </div>

            <div className="rounded-[34px] overflow-hidden relative h-[375px]">
              <Link href="#">
                <img
                  src="/assets/insta-2.webp"
                  className="w-full h-full object-cover"
                  alt="Hello lovely people! I'm truly overwhelmed by the amazing response to Ojas Play Café in Hornchurch! I'm working hard to make it a magical and special place for both little ones and adults. My goal is for everyone to enjoy a truly unique experience. As a mum who's visited countless soft play spots, I wanted to create something truly special and heartfelt. I'll update you as soon as we have a confirmed opening date, and I promise it'll be worth the wait! 😇☕️🌳😊"
                />
              </Link>
            </div>

            <div className="rounded-[34px] overflow-hidden relative h-[375px]">
              <Link href="#">
                <img
                  src="/assets/insta-3.webp"
                  className="w-full h-full object-cover"
                  alt="Exciting News, Hornchurch! 🎉 Ojas Play Café is opening soon! A perfect space where kids can enjoy endless fun in our soft play area, bringing the magic of nature indoors.🌳 While the little ones explore, parents can unwind with freshly brewed coffee and delicious cakes. Stay tuned for more updates - we can't wait to welcome you! ☕🍰 #Ojasplaycafé #comingsoon #comingsoon #hornchurch  #unquie #imaginativeplay #softplayandcoffee☕ #fun #natureindoors"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full bg-[#5badb1]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 90.1"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path
            fill="#ffefdc"
            d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z"
          />
        </svg>
      </div>

      <Footer />
    </div>
  );
}

import React from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Contact Us | Alatteoffun Play Café",
  description: "Get in touch with Alatteoffun Play Café.",
};

export default function ContactPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-[#FDFDFD] pt-10 md:pt-2 px-7.5 overflow-hidden">
        <div className="max-w-300 lg:px-7 mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10">

          <div className="w-full md:w-[45%] mb-12 md:mb-0 md:-mt-20">
            <h1 className="text-5xl md:text-[80px] leading-[0.9] text-[#7BAE74] font-normal uppercase tracking-[0.01em] mb-4">
              CONTACT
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
                src="/assets/contact-hero.png"
                alt="Contact Hero"
                className="w-[250px] md:w-[420px] h-[250px] md:h-[420px] object-contain"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Down-pointing wave transition from Hero to Body */}
      <div className="relative bg-transparent left-0 w-full z-30 -mt-11 md:-mt-24">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-9 md:h-auto fill-[#FDEBD9]">
          <path d="M0,90v-15.8C76.8,67.1,147.9,40.7,208.6,0c71.6,48.1,157.7,76.1,250.5,76.1S638,48.1,709.5,0c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c60.7,40.7,131.9,67.1,208.6,74.2v15.8H0Z" />
        </svg>
      </div>

      {/* Main Body Section */}
      <div className="bg-[#FDEBD9] w-full pb-20 md:pb-40 px-7.5 relative -top-2 z-20">

        <section className="max-w-300 mx-auto pt-16 md:pt-24 flex flex-col md:flex-row gap-10 md:gap-16">

          {/* Left Column - Contact Cards */}
          <div className="w-full md:w-[40%] flex flex-col gap-6">

            {/* Call Us */}
            <div className="bg-[#dcebd7] rounded-3xl p-8">
              <h3 className="text-[#7BAE74] text-xl font-bold uppercase tracking-wide mb-4">CALL US</h3>
              <p className="text-[#333] text-lg font-semibold">07566 260651</p>
            </div>

            {/* Email Us */}
            <div className="bg-[#f0c4de] rounded-3xl p-8">
              <h3 className="text-[#7BAE74] text-xl font-bold uppercase tracking-wide mb-4">EMAIL US</h3>
              <p className="text-[#333] text-lg font-semibold break-all">Office@alatteoffun.com</p>
            </div>

            {/* Find Us */}
            <div className="bg-[#F5F0E8] rounded-3xl p-8">
              <h3 className="text-[#7BAE74] text-xl font-bold uppercase tracking-wide mb-4">FIND US</h3>
              <p className="text-[#333] text-lg font-semibold leading-relaxed mb-6">
                169 High Street, <br />
                Hornchurch, <br />
                RM11 3XS
              </p>
              <Link href="https://maps.google.com/?q=169+High+Street,+Hornchurch,+RM11+3XS" target="_blank" rel="noopener noreferrer" className="text-[#333] text-sm font-bold hover:underline">
                Open in Maps
              </Link>
            </div>

          </div>

          {/* Right Column - Map */}
          <div className="w-full md:w-[60%] h-[400px] md:h-auto rounded-3xl overflow-hidden shadow-sm">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.352065628068!2d0.22118200000000002!3d51.561779099999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8bb1c8401e3c3%3A0xd42101c1e1e5ff55!2s169%20High%20St%2C%20Hornchurch%20RM11%203XS%2C%20UK!5e0!3m2!1sen!2s!4v1783370495723!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '100%' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </section>

      </div>

      {/* Down-pointing wave transition from Body (#FDEBD9) to Footer (#7BAE74) */}
      <div className="w-full bg-[#7BAE74] relative z-20 -mt-5">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#FDEBD9" d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z" />
        </svg>
      </div>

      <Footer />
    </>
  );
}

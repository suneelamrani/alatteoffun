import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FAQAccordion from "../components/FAQAccordion";

export const metadata = {
  title: "FAQ | Alatteoffun Play Café",
  description: "Frequently Asked Questions about Alatteoffun Play Café.",
};

export default function FAQPage() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="bg-[#FEFDFD] pt-10 md:pt-2 px-7.5 relative overflow-hidden">
        <div className="max-w-300 lg:px-7 mx-auto w-full flex flex-col md:flex-row items-center justify-between relative z-10">

          <div className="w-full md:w-[45%] mb-12 md:mb-0 md:pr-10 md:-mt-32">
            <h1 className="text-5xl md:text-[90px] leading-[0.9] text-[#7BAE74] font-normal uppercase tracking-[0.01em] mb-4">
              FAQ
            </h1>

            <img src="/assets/hero-swiggle.png" alt="squiggly line" className="h-4 md:h-5.5 mb-8" />

            <p className="text-[#7BAE74]/80 text-lg md:text-xl font-medium max-w-md leading-[1.4]">
              Make your child's special day truly memorable at Alatteoffun Play Café!
            </p>
          </div>

          <div className="w-full md:w-[55%] flex justify-center md:justify-end relative">

            {/* Image */}
            <div className="relative z-10">
              <img
                src="/assets/faq-hero.png"
                alt="FAQ Hero"
                className="w-[280px] md:w-[450px] h-auto object-contain"
              />
            </div>
          </div>

        </div>

        {/* Up-pointing wave transition */}
        <div className="absolute left-0 bottom-7 md:bottom-8 w-full z-20">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1920 90.1"
            className="w-full h-9 md:h-auto fill-[#EDE3D0]"
          >
            <path d="M0,90v-15.8C76.8,67.1,147.9,40.7,208.6,0c71.6,48.1,157.7,76.1,250.5,76.1S638,48.1,709.5,0c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c71.6,48.1,157.7,76.1,250.5,76.1s178.9-28,250.5-76.1c60.7,40.7,131.9,67.1,208.6,74.2v15.8H0Z" />
          </svg>
        </div>
      </section>

      {/* FAQ Content Section */}
      <section className="bg-[#EDE3D0] px-7.5 relative z-20 -top-10">
        <div className="max-w-300 mx-auto w-full md:px-3.75 pt-10 pb-10 md:pt-16 md:pb-32">
          <FAQAccordion />
        </div>
      </section>

      {/* Wave transition to footer */}
      <div className="w-full bg-[#7BAE74] relative z-20">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 90.1" className="w-full h-auto block" preserveAspectRatio="none">
          <path fill="#EDE3D0" d="M1920,0v15.8c-76.8,7.1-147.9,33.4-208.6,74.2-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1c-71.6-48.1-157.7-76.1-250.5-76.1s-178.9,28-250.5,76.1C147.9,49.3,76.8,22.9,0,15.8V0h1920Z" />
        </svg>
      </div>

      <Footer />
    </>
  );
}

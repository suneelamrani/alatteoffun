"use client";
import React, { useState } from 'react';

const details = [
  { 
    title: "TELL US ABOUT YOUR ALLERGIES", 
    content: "If you or your child have specific food allergies or dietary restrictions, please inform a member of our team before booking a party or event, and also when making purchases in our cafe. You and your child's safety is very important to us." 
  },
  { 
    title: "ADD-ONS", 
    content: "Additional options can be added to your party package upon request. Please speak to our team for more information." 
  },
  { 
    title: "THEMES", 
    content: "We offer a variety of themes for your child's party. Contact us to discuss the options available for your chosen package." 
  },
  { 
    title: "PLATTERS PROVIDED", 
    content: "Our platters include a selection of child-friendly favorites. Adult platters are also available to add to your booking." 
  },
  { 
    title: "NUT & ALLERGY DISCLAIMER", 
    content: "While we take precautions to prevent cross-contamination, please be aware that our kitchen handles nuts and other allergens. We cannot guarantee a completely allergen-free environment." 
  }
];

const PartyAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="w-full max-w-[900px] mx-auto flex flex-col md:gap-y-2">
      {details.map((item, index) => (
        <div key={index} className="border-b border-[#d8ccb8] py-3 md:py-5">
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center text-left py-2 focus:outline-none cursor-pointer"
          >
            <h4 className="text-[#7BAE74] text-lg md:text-[22px] leading-tight font-normal uppercase tracking-wide pr-6">
              {item.title}
            </h4>
            <span className="text-[#7BAE74] text-3xl font-normal leading-none">
              {openIndex === index ? '-' : '+'}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-[300px] opacity-100 mt-3" : "max-h-0 opacity-0"
              }`}
          >
            <p className="text-[#333] font-medium text-base leading-[1.6]">
              {item.content}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PartyAccordion;

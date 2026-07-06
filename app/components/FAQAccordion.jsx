"use client";
import React, { useState } from 'react';

const faqs = [
  { question: "CAN WE BRING OUR OWN FOOD OR DRINKS TO THE PLAY AREA?", answer: "No, we have a fully stocked café with delicious food and drinks for both children and adults. However, baby food and formula are permitted." },
  { question: "DO I HAVE TO BOOK A PRAM?", answer: "Yes, pram space is limited, so please ensure you book a pram space if required when making your reservation." },
  { question: "WHERE IS THE NEAREST PARKING?", answer: "There is pay and display parking available on the surrounding streets and nearby public car parks." },
  { question: "HOW DO I BOOK MY PARTY?", answer: "You can book your party through our online booking system or by contacting us directly via email or phone." },
  { question: "WHAT HAPPENS IF I NEED TO CANCEL MY GENERAL ADMISSION BOOKING?", answer: "Please refer to our cancellation policy on our website. Generally, tickets are non-refundable but can be transferred with sufficient notice." },
  { question: "CAN CHILDREN ATTEND ALONE?", answer: "No, all children must be accompanied and supervised by a responsible adult (18+) at all times." },
  { question: "HOW CAN I CANCEL MY PARTY BOOKING?", answer: "Party cancellations must be made in writing via email. Please check our terms and conditions for our refund policy regarding parties." },
  { question: "CAN I PAY WITH CASH AT THE CAFÉ?", answer: "Please note we are a cashless company. We accept all major credit and debit cards." },
  { question: "CAN I WEAR SHOES IN THE SOFT PLAY AND CAFÉ?", answer: "Shoes must be removed and socks must be worn at all times in the soft play areas by both adults and children for hygiene and safety." }
];

const FAQAccordion = () => {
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
      {faqs.map((faq, index) => (
        <div key={index} className="border-b border-[#d8ccb8] py-3 md:py-5">
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center text-left py-2 focus:outline-none cursor-pointer"
          >
            <h4 className="text-[#7BAE74] text-lg md:text-[22px] leading-tight font-normal uppercase tracking-wide pr-6">
              {faq.question}
            </h4>
            <span className="text-[#7BAE74] text-3xl font-normal leading-none">
              {openIndex === index ? '-' : '+'}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-[300px] opacity-100 mt-3" : "max-h-0 opacity-0"
              }`}
          >
            <p className="text-[#7BAE74] font-normal text-base leading-[1.6]">
              {faq.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQAccordion;

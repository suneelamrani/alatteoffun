"use client";

import React, { useState } from "react";

const faqs = [
  {
    question: "CAN WE BRING OUR OWN FOOD OR DRINKS TO THE PLAY AREA?",
    answer:
      "No, we have a fully stocked café with delicious food and drinks for both children and adults. However, baby food and formula are permitted.",
  },
  {
    question: "DO I HAVE TO BOOK A PRAM SPACE?",
    answer:
      "No, buggies do not have to be booked.",
  },
  {
    question: "WHERE IS THE NEAREST PARKING?",
    answer:
      "There is pay and display parking available on the surrounding streets and nearby public car parks.",
  },
  {
    question: "HOW DO I BOOK MY PARTY?",
    answer:
      "All party bookings can be made through our social media, email, or phone. Please contact us to discuss your party requirements and availability.",
  },
  {
    question: "WHAT HAPPENS IF I NEED TO CANCEL MY GENERAL ADMISSION BOOKING?",
    answer:
      "All events are non-refundable. We will do our best to transfer your booking to another date, but sufficient notice must be given. Please contact us as soon as possible if you need to make a change.",
  },
  {
    question: "CAN CHILDREN ATTEND ALONE?",
    answer:
      "No, all children must be accompanied and supervised by a responsible adult (18+) at all times.",
  },
  {
    question: "HOW CAN I CANCEL MY PARTY BOOKING?",
    answer:
      "All party bookings are confirmed by a non-refundable deposit to secure your date. If less than 2 weeks' notice is given before the party date, the party must be paid in full. Please contact us by email if you need to cancel your party booking.",
  },
  {
    question: "CAN I PAY WITH CASH AT THE CAFÉ?",
    answer:
      "Yes, both cash and card payments are accepted.",
  },
  {
    question: "CAN I WEAR SHOES IN THE SOFT PLAY AND CAFÉ?",
    answer:
      "Shoes must be removed and socks must be worn at all times in the soft play areas by both adults and children for hygiene and safety.",
  },
];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-[900px] mx-auto flex flex-col md:gap-y-2">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border-b border-[#d8ccb8] py-3 md:py-5"
        >
          <button
            type="button"
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center text-left py-2 focus:outline-none cursor-pointer"
          >
            <h4 className="text-[#7BAE74] text-lg md:text-[22px] leading-tight font-normal uppercase tracking-wide pr-6">
              {faq.question}
            </h4>

            <span className="text-[#7BAE74] text-3xl font-normal leading-none flex-shrink-0">
              {openIndex === index ? "-" : "+"}
            </span>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index
                ? "max-h-[400px] opacity-100 mt-3"
                : "max-h-0 opacity-0"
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
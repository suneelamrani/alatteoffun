"use client";

import React, { useState } from "react";
import { FaArrowRight, FaTimes } from "react-icons/fa";

const cards = [
  {
    title: "Play Sessions",
    bgColor: "#F5F0E8",
    bgImage: "/assets/home-box-1.png",
    bubble: "/assets/yellow-bubble.png",
  },
  {
    title: "Party Time!",
    bgColor: "#EDE3D0",
    bgImage: "/assets/home-box-2.png",
    bubble: "/assets/green-bubble.png",
  },
  {
    title: "Latte of fun CafÉ",
    bgColor: "#dcebd7",
    bgImage: "/assets/home-box-3.png",
  },
];

const CardSection = () => {
  const [showPartyPoster, setShowPartyPoster] = useState(false);

  const handleCardClick = (index) => {
    // Only Party Time card opens the party package poster
    if (index === 1) {
      setShowPartyPoster(true);
    }
  };

  return (
    <>
      <section className="bg-[#7BAE74] w-full px-7.5 py-[7%] -mt-2 relative z-20">
        <div className="max-w-300 mx-auto grid grid-cols-1 md:grid-cols-3 gap-y-7.5">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(index)}
              className={`group relative md:mx-3.75 rounded-[34px] overflow-hidden hover:scale-[1.025] transition-all duration-300 ease-in-out ${index === 1 ? "cursor-pointer" : ""
                }`}
              style={{
                backgroundColor: card.bgColor,
                backgroundImage: `url(${card.bgImage})`,
                backgroundPosition: "left bottom",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="pt-7.5 px-7.5 pb-[90%] flex flex-col">
                <h3 className="text-[#4A7A42] text-[60px] leading-[0.9] font-normal uppercase tracking-[0.01em]">
                  {card.title}
                </h3>

                {/* Arrow hidden only on Play Sessions */}
                {index !== 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick(index);
                    }}
                    className="absolute right-6 bottom-6 opacity-40 group-hover:opacity-100 transition-all duration-300 text-[22px] bg-white w-13.25 h-13.25 rounded-full flex items-center justify-center"
                  >
                    <FaArrowRight />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Party Package Poster Modal */}
      {showPartyPoster && (
        <div
          className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-5"
          onClick={() => setShowPartyPoster(false)}
        >
          <div
            className="max-h-[95vh] max-w-[90vw]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowPartyPoster(false)}
              className="absolute right-3 top-3 cursor-pointer z-10 w-6 h-6 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            >
              <FaTimes size={12} />
            </button>

            {/* Party Package Poster */}
            <img
              src="/assets/party-package-poster.jpeg"
              alt="Party Package"
              className="max-h-[95vh] max-w-[90vw] w-auto h-auto object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CardSection;
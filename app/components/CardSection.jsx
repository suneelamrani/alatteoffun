import React from "react";
import { FaArrowRight } from "react-icons/fa";

const cards = [
  {
    title: "Play Sessions",
    bgColor: "#F5F0E8",
    bgImage: "/assets/home-box-1.png",
    bubble: "/assets/yellow-bubble.png",
    price: "£9.50",
  },
  {
    title: "Party Time!",
    bgColor: "#EDE3D0",
    bgImage: "/assets/home-box-2.png",
    bubble: "/assets/green-bubble.png",
    price: "£350",
  },
  {
    title: "Ashford hale CafÉ",
    bgColor: "#dcebd7",
    bgImage: "/assets/home-box-3.png",
  },
];

const CardSection = () => {
  return (
    <section className="bg-[#7BAE74] w-full px-7.5 py-[7%] -mt-2 relative z-20">
      <div className="max-w-300 mx-auto grid grid-cols-1 md:grid-cols-3 gap-y-7.5">
        {cards.map((card, index) => (
          <div
            key={index}
            className="group relative md:mx-3.75 rounded-[34px] overflow-hidden hover:scale-[1.025] transition-all duration-300 ease-in-out cursor-pointer"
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

              {card.price && (
                <div
                  className="absolute right-7.5 top-[35%] text-[#4A7A42] text-[32px] leading-[0.9em] flex items-center justify-center w-33.25 h-33.25 text-center"
                  style={{
                    backgroundImage: `url(${card.bubble})`,
                    backgroundSize: "contain",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    transform: "rotate(-14deg)",
                  }}
                >
                  <div>
                    <h4>
                      From <br /> {card.price}
                    </h4>
                  </div>
                </div>
              )}

              <button className="absolute right-6 bottom-6 opacity-40 group-hover:opacity-100 transition-all duration-300 text-[22px] bg-white w-13.25 h-13.25 rounded-full flex items-center justify-center">
                <FaArrowRight />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CardSection;
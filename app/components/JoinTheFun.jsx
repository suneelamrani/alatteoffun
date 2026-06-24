"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

const features = [
  {
    title: "Delicious Café Offerings",
    description:
      "While the little ones play, parents can enjoy our café’s selection of freshly brewed coffee, delightful cakes, paninis, croissants, and sandwiches. We also offer milk, cookies, and a variety of drinks for the children.",
    icon: "/assets/home-icon1-min-1.png",
  },

  {
    title: "Interchangeable play features",
    description:
      "Our flexibility allows us to adapt the play space with changing seasons and themes, making each visit feel fresh and exciting for kids.",
    icon: "/assets/home-icon2-min.png",
  },

  {
    title: "Perfect for  All Ages",
    description:
      "Whether your child is a curious baby, a lively toddler, or an adventurous preschooler, our play cafe has something to entertain and engage every age group.",
    icon: "/assets/home-icon3-min.png",
  },

  {
    title: "Relaxing Atmosphere ",
    description:
      "While the kids have a blast, parents can unwind in our comfortable seating area, making it an ideal place for socialising and relaxing.",
    icon: "/assets/home-icon4-min.png",
  },

  {
    title: "Indoor Grass Flooring",
    description:
      "Our cafe features unique indoor grass flooring, giving children the sensation of playing outdoors while staying in a safe and comfortable environment.",
    icon: "/assets/home-icon5-min.png",
  },

  {
    title: "Exciting Play Zones",
    description:
      "From a climbing apparatus with a slide to a dedicated baby area, our play zones cater to 0-5 age groups, ensuring every child finds something to enjoy.",
    icon: "/assets/home-icon6-min.png",
  },

  {
    title: "Cozy  Book Nook",
    description:
      "Encourage a love for reading in our cosy book area, where children can enjoy story time and let their imaginations run wild with a great selection of books.",
    icon: "/assets/home-icon7-min.png",
  },

  {
    title: "Ride-On Fun  with Small Cars",
    description:
      "Kids can hop on and ride small cars around the play area, adding an extra layer of excitement to their experience.",
    icon: "/assets/home-icon8-min.png",
  },
];

export default function JoinTheFun() {
  return (
    <section className="w-full bg-[#e3edfa]">
      {/* Header row */}
      <div className="pt-[7%] px-7.5">
        <div className="flex md:items-center justify-between flex-col md:flex-row space-y-4 max-w-300 w-full mx-auto md:px-3.75">
          <h2 className="text-5xl md:text-[90px] font-normal uppercase tracking-[0.01em] leading-[0.9] text-[#5badb1]">
            Join the Fun!
          </h2>

          {/* Swiper nav buttons */}
          <div className="flex items-center gap-2.5">
            <button
              className="join-prev flex h-12.5 md:h-20 w-12.5 md:w-20 items-center justify-center rounded-full bg-white text-xl md:text-[33px] cursor-pointer opacity-40 transition-all duration-500 hover:opacity-100"
              aria-label="Previous"
            >
              <FaArrowLeft />
            </button>

            <button
              className="join-next flex h-12.5 md:h-20 w-12.5 md:w-20 items-center justify-center rounded-full bg-white text-xl md:text-[33px] cursor-pointer opacity-40 transition-all duration-500 hover:opacity-100"
              aria-label="Next"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Swiper */}
      <div className="pt-11 pb-14">
        <Swiper
          modules={[Navigation]}
          navigation={{ prevEl: ".join-prev", nextEl: ".join-next" }}
          slidesPerView={1.2}
          slidesOffsetBefore={30}
          slidesOffsetAfter={30}
          spaceBetween={42}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 4.2 },
            1280: { slidesPerView: 5 },
          }}
        >
          {features.map((f) => (
            <SwiperSlide key={f.title}>
              <div className="flex flex-col">
                {/* Icon blob */}
                <img src={f.icon} alt={f.title} loading="lazy" className="h-41.25 w-fit" />

                {/* Title */}
                <h3 className="text-xl md:text-[28px] mt-6 mb-4 max-w-57.5 text-[#5badb1] font-normal tracking-[0.01em] w-full uppercase leading-none">
                  {f.title}
                </h3>

                {/* Description */}
                <p className="text-base text-[#333] leading-[1.6] font-semibold">
                  {f.description}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

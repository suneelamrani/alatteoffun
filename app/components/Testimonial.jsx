"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    quote:
      "My little one absolutely loves the changing themes in the play area, and I love that it keeps things fresh and exciting for her.",
    author: "Sarah M",
  },
  {
    quote:
      "My little one absolutely loves the changing themes in the play area, and I love that it keeps things fresh and exciting for her.",
    author: "Sarah M",
  },
  {
    quote:
      "My little one absolutely loves the changing themes in the play area, and I love that it keeps things fresh and exciting for her.",
    author: "Sarah M",
  },
];

export default function TestimonialSlider() {
  return (
    <section
      className="relative w-full overflow-x-hidden py-[55px] md:py-[7%] px-7.5"
      style={{
        background: "linear-gradient(180deg, #e3edfa 0%, #ffffff 50%)",
      }}
    >
      <div className="max-w-300 mx-auto md:px-7.5 w-full relative">
        <div>
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            className="testimonial-swiper"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div
                  style={{
                    backgroundImage: "url('/assets/quote-bg-min.png')",
                    backgroundPosition: "50% 20%",
                    backgroundSize: "contain",
                    backgroundRepeat: "no-repeat",
                  }}
                  className="relative flex flex-col items-center text-center px-4 py-9 max-w-[970px] w-full mx-auto"
                >
                  <h3 className="text-3xl md:text-[60px] leading-[0.9] font-normal text-[#b5d2f0] uppercase tracking-[0.01em]">
                    &ldquo;{t.quote}&rdquo;
                  </h3>

                  <div className="mt-10 mb-7.5">
                    <img
                      src="/assets/hero-swiggle.png"
                      alt="hero-swiggle"
                      loading="lazy"
                      className="h-2.5 md:h-auto"
                    />
                  </div>

                  <p className="text-lg md:text-2xl font-semibold text-[#b5d2f0] mb-7.5">
                    {t.author}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <style>{`
        .testimonial-swiper .swiper-pagination {
          bottom: 0px;
        }
        .testimonial-swiper .swiper-pagination-bullet {
          width: 20px;
          height: 20px;
          background: #c0e1d7;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .testimonial-swiper .swiper-pagination-bullet-active {
          background: #5badb1;
          opacity: 1;
          transform: scale(1.1);
        }
      `}</style>
      </div>
    </section>
  );
}

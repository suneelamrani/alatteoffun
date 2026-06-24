import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const About = () => {
  return (
    <section className="px-7.5 py-16 md:py-[7%] bg-[#EDE3D0]">
      <div className="max-w-300 mx-auto md:px-3.75 w-full grid grid-cols-1 md:grid-cols-2 items-start gap-7.5">
        <div className="relative">
          <img
            src="/assets/home-image-side-min.png"
            alt="home-image-side-min"
            className="w-auto h-full"
          />

          <div
            className="text-[#4A7A42] w-[201px] h-[201px] flex items-center justify-center text-[34px] text-center leading-[0.8em] absolute right-[5%] -bottom-4 z-40"
            style={{
              backgroundImage: "url('/assets/yellow-bubble.png')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center center",
              backgroundSize: "contain",
              transform: "rotate(-14deg)",
            }}
          >
            <div>
              <h4>Fun for all the family</h4>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-5xl md:text-[70px] lg:text-[90px] font-normal uppercase tracking-[0.01em] leading-[0.9] text-[#4A7A42] mb-6">
            Horn-church's only soft play café
          </h2>

          <p className="text-base text-[#333] leading-[1.6] font-semibold">
            Our soft play area is designed for children aged 0-5, with dedicated
            zones for babies and toddlers. The baby area features a cosy haven
            with cushioned play equipment and an exciting play structure for
            toddlers to go on adventures – all crafted to captivate and
            entertain your little ones in a gentle, nurturing setting.
          </p>

          <Link
            href="#"
            className="text-[#27500A] text-lg leading-[1.5em] mt-9 font-semibold w-fit bg-[#dcebd7] rounded-full flex items-center py-3.75 px-7.25 transition-transform duration-200 hover:scale-105"
          >
            About us <FaArrowRight className="ml-2.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;
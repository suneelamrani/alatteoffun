import Link from "next/link";
import React from "react";

import { FaTiktok, FaInstagram, FaArrowRight } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#7BAE74] py-[55px] md:py-[7%] px-7.5">
        <div className="max-w-300 w-full mx-auto lg:px-3.75">
          <div className="flex sm:items-center justify-between flex-col sm:flex-row gap-y-6 w-full">
            <Link href="/">
              <img src="/assets/logo.png" alt="logo" className="h-20" />
            </Link>

            <h4 className="text-[28px] leading-none text-[#b5d2f0] font-normal tracking-[0.01em] max-w-[235px] w-full">
              Where little adventures{" "}
              <strong className="text-[#fdd5a5]">meet big smiles</strong>
            </h4>
          </div>

          <img
            src="/assets/footer-wiggle-min.png"
            alt="footer-wiggle-min"
            className="w-full h-2.5 md:h-auto my-14"
          />

          <div className="flex h-full flex-col md:flex-row gap-y-3">
            <div className="md:w-[40%] px-3.75">
              <p className="text-lg lg:text-2xl mb-4 text-white font-semibold">
                <Link href="tel:07566 260 651">07566 260 651</Link>
                <br />
                <Link href="mailto:hello@ashfordhale.co.uk">
                  hello@ashfordhale.co.uk
                </Link>
              </p>

              <p className="text-base text-white font-semibold mb-4">
                169 High Street, Hornchurch, RM11 3XS
              </p>

              <div className="flex gap-4 mt-9">
                <Link href="#" className="text-4xl text-white">
                  <FaInstagram />
                </Link>

                <Link href="#" className="text-4xl text-white">
                  <FaTiktok />
                </Link>
              </div>
            </div>

            <nav className="md:w-[16.6%] px-3.75">
              <ul>
                <li>
                  <Link
                    href="#"
                    className="leading-[1.8em] text-base text-white font-semibold w-full transition-colors duration-300 hover:text-[#c0e1d7]"
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="leading-[1.8em] text-base text-white font-semibold w-full transition-colors duration-300 hover:text-[#c0e1d7]"
                  >
                    About
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="leading-[1.8em] text-base text-white font-semibold w-full transition-colors duration-300 hover:text-[#c0e1d7]"
                  >
                    FAQ
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="leading-[1.8em] text-base text-white font-semibold w-full transition-colors duration-300 hover:text-[#c0e1d7]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            <nav className="md:w-[16.6%] px-3.75">
              <ul>
                <li>
                  <Link
                    href="#"
                    className="leading-[1.8em] text-base text-white font-semibold w-full transition-colors duration-300 hover:text-[#c0e1d7]"
                  >
                    Play Sessions
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="leading-[1.8em] text-base text-white font-semibold w-full transition-colors duration-300 hover:text-[#c0e1d7]"
                  >
                    Party Time
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="leading-[1.8em] text-base text-white font-semibold w-full transition-colors duration-300 hover:text-[#c0e1d7]"
                  >
                    Café
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="md:w-[20%] px-3.75 flex flex-col md:items-center h-full">
              <Link
                href="#"
                className="text-[#333] text-lg leading-[1.5em] w-full font-semibold bg-[#f0c4de] rounded-full flex items-center justify-center py-3.75 px-7.25 transition-transform duration-200 hover:scale-105"
              >
                Book Now <FaArrowRight className="ml-2.5" />
              </Link>

              <p className="text-white font-semibold text-base py-4 mt-auto">
                Please note we are a cashless company.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div className="px-7.5 py-6 bg-white">
        <div className="max-w-300 w-full mx-auto md:px-3.75 flex justify-between md:items-center flex-col md:flex-row gap-y-2">
          <p className="text-[#7BAE74] text-xs font-semibold">
            Copyright © 2024 ashford hale Play Café |{" "}
            <Link href="#" target="_blank">
              Terms & Conditions
            </Link>{" "}
            |{" "}
            <Link href="#" target="_blank">
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link href="#" target="_blank">
              Terms of use
            </Link>
          </p>

          <p className="text-[#7BAE74] text-xs font-semibold">
            <Link href="#" target="_blank">
              Website Agency
            </Link>{" "}
            |{" "}
            <Link href="#" target="_blank">
              Website Agency
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;

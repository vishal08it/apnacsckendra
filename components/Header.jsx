"use client";

import {
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import Navbar from "@/components/Navbar";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between px-4 sm:px-6 py-2 gap-3 sm:gap-0">

        {/* Left Side */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">

          <img
            src="/images/logos.png"
            alt="Logo"
            className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
          />

          <div className="text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold text-yellow-400 leading-tight">
              APNA CSC KENDRA
            </h1>

            <p className="text-xs text-gray-200">
              Tour & Travel | Online Services
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto mt-1 sm:mt-0">

          <div className="flex items-center gap-2 text-left">
            <FaPhoneAlt className="text-yellow-400 text-base sm:text-lg shrink-0" />

            <div>
              <p className="font-semibold text-xs sm:text-sm">Call Us</p>
              <p className="text-xs sm:text-sm">+91 9241741961</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-left">
            <FaEnvelope className="text-yellow-400 text-base sm:text-lg shrink-0" />

            <div>
              <p className="font-semibold text-xs sm:text-sm">Email</p>
              <p className="text-xs sm:text-sm">apnacsc1989@gmail.com</p>
            </div>
          </div>

        </div>

      </div>

      <Navbar />

    </header>
  );
}
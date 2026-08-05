"use client";

import {
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import Navbar from "@/components/Navbar";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between px-6 py-2">

        {/* Left Side */}

        <div className="flex items-center gap-3">

          <img
            src="/images/logos.png"
            alt="Logo"
            className="w-14 h-14 object-contain"
          />

          <div>
            <h1 className="text-2xl font-bold text-yellow-400 leading-tight">
              APNA CSC KENDRA
            </h1>

            <p className="text-xs text-gray-200">
              Tour & Travel | Online Services
            </p>
          </div>

        </div>

        {/* Right Side */}

        <div className="flex flex-wrap items-center gap-6 mt-2 lg:mt-0">

          <div className="flex items-center gap-2">
            <FaPhoneAlt className="text-yellow-400 text-lg" />

            <div>
              <p className="font-semibold text-sm">Call Us</p>
              <p className="text-sm">+91 9241741961</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <FaEnvelope className="text-yellow-400 text-lg" />

            <div>
              <p className="font-semibold text-sm">Email</p>
              <p className="text-sm">apnacsc1989@gmail.com</p>
            </div>
          </div>

        </div>

      </div>

      <Navbar />

    </header>
  );
}
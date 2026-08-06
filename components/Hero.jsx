"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp, FaCheckCircle } from "react-icons/fa";

export default function Hero() {
  const [currentVehicle, setCurrentVehicle] = useState(0);

  const vehicles = [
    { src: "/images/scorpio.png", alt: "Scorpio" },
    { src: "/images/swift.png", alt: "Swift" },
    { src: "/images/dzire.png", alt: "Dzire" },
  ];

  // Automatically cycle through vehicles on mobile
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVehicle((prev) => (prev + 1) % vehicles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, [vehicles.length]);

  return (
    <section id="home">

      {/* Hero Banner */}
      <div className="relative w-full min-h-[600px] lg:h-[600px] overflow-hidden flex items-center py-10 lg:py-0">

        {/* Background Image */}
        <Image
          src="/images/banner.jpeg"
          alt="Banner"
          fill
          priority
          className="object-cover object-top"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/45"></div>

        {/* Content */}
        <div className="relative z-10 w-full flex items-center">

          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">

              {/* Left Side */}
              <div className="text-white text-center lg:text-left">
                {/* <p className="text-yellow-400 text-base sm:text-lg md:text-xl font-bold mb-2">
                  हमारी सेवाएं
                </p> */}

                {/* <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold">
                  APNA
                </h1> */}

                {/* <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-red-500">
                  TOUR & TRAVEL
                </h2> */}

                {/* <p className="mt-4 text-base sm:text-lg">
                  Dream • Explore • Discover
                </p>

                <p className="text-base sm:text-lg">
                  Your Journey, Our Responsibility
                </p> */}

                <div className="flex gap-3 mt-6 flex-wrap justify-center lg:justify-start">

                  <a
                    href="tel:+919241741961"
                    className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-bold text-sm sm:text-base"
                  >
                    Book Now
                  </a>

                  <a
                    href="tel:+919241741961"
                    className="bg-blue-700 hover:bg-blue-800 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg flex items-center gap-2 text-sm sm:text-base"
                  >
                    <FaPhoneAlt />
                    Call
                  </a>

                  <a
                    href="https://wa.me/919241741961"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg flex items-center gap-2 text-sm sm:text-base"
                  >
                    <FaWhatsapp />
                    WhatsApp
                  </a>

                </div>
              </div>

              {/* Right Side */}
              <div>
                {/* Mobile View: Compact Single Vehicle Container */}
                <div className="block sm:hidden">
                  <div
                    className="rounded-xl shadow-lg p-2 h-28 max-w-[250px] mx-auto flex items-center justify-center transition-all duration-500"
                    style={{
                      background:
                        "linear-gradient(90deg, #FF9933 0%, #FFD9BF 20%, #FFFFFF 50%, #D8F5D1 80%, #138808 100%)",
                    }}
                  >
                    <Image
                      src={vehicles[currentVehicle].src}
                      alt={vehicles[currentVehicle].alt}
                      width={280}
                      height={160}
                      className="w-full h-22 object-contain transition-all duration-500"
                      priority
                    />
                  </div>
                </div>

                {/* Desktop & Tablet View: 3 Vehicles Side by Side */}
                <div className="hidden sm:grid sm:grid-cols-3 gap-3 sm:gap-4">
                  {vehicles.map((v, index) => (
                    <div
                      key={index}
                      className="rounded-xl shadow-lg p-3 h-32 sm:h-36 md:h-40 flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(90deg, #FF9933 0%, #FFD9BF 20%, #FFFFFF 50%, #D8F5D1 80%, #138808 100%)",
                      }}
                    >
                      <Image
                        src={v.src}
                        alt={v.alt}
                        width={350}
                        height={200}
                        className="w-full h-24 sm:h-28 md:h-32 object-contain hover:scale-110 transition duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Features */}
      <div className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 text-center text-sm sm:text-base">

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 shrink-0" />
              <span>Best Prices</span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 shrink-0" />
              <span>24×7 Support</span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 shrink-0" />
              <span>Safe Travel</span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 shrink-0" />
              <span>Trusted Service</span>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
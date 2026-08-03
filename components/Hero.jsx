"use client";

import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp, FaCheckCircle } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative">

      {/* Background Banner */}

      <div className="relative h-[450px]">

        <Image
          src="/images/banner.jpeg"
          alt="Banner"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-black/35"></div>

        {/* Content */}

        <div className="absolute inset-0 flex items-center">

          <div className="max-w-7xl mx-auto w-full px-6">

            <div className="grid lg:grid-cols-2 gap-10 items-center">

              {/* LEFT */}

              <div className="text-white">

                <p className="text-yellow-400 text-2xl font-bold mb-3">
                  हमारी सेवाएं
                </p>

                <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                  APNA
                </h1>

                <h2 className="text-4xl md:text-6xl font-extrabold text-red-500">
                  TOUR & TRAVEL
                </h2>

                <p className="mt-5 text-xl">
                  Dream • Explore • Discover
                </p>

                <p className="mt-3 text-lg">
                  Your Journey, Our Responsibility
                </p>

                <div className="flex flex-wrap gap-4 mt-8">

                  <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-3 rounded-lg font-bold">
                    Book Now
                  </button>

                  <a
                    href="tel:9963291796"
                    className="bg-blue-700 hover:bg-blue-800 px-8 py-3 rounded-lg flex items-center gap-2"
                  >
                    <FaPhoneAlt />
                    Call Now
                  </a>

                  <a
                    href="https://wa.me/919963291796"
                    target="_blank"
                    className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg flex items-center gap-2"
                  >
                    <FaWhatsapp />
                    WhatsApp
                  </a>

                </div>

              </div>

              {/* RIGHT */}

              <div className="relative">

                <div className="grid grid-cols-3 gap-4">

                  <div className="bg-white rounded-xl shadow-lg p-3">
                    <Image
                      src="/images/scorpio.jpg"
                      alt="Scorpio"
                      width={400}
                      height={250}
                      className="w-full h-40 object-contain"
                    />
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-3">
                    <Image
                      src="/images/swift.png"
                      alt="Swift"
                      width={400}
                      height={250}
                      className="w-full h-40 object-contain"
                    />
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-3">
                    <Image
                      src="/images/dzire.AVIF"
                      alt="Dzire"
                      width={400}
                      height={250}
                      className="w-full h-40 object-contain"
                    />
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Features */}

      <div className="bg-blue-900 text-white">

        <div className="max-w-7xl mx-auto px-6 py-6">

          <div className="grid md:grid-cols-4 gap-6 text-center">

            <div className="flex items-center justify-center gap-3">
              <FaCheckCircle className="text-yellow-400 text-2xl" />
              <span className="font-semibold">
                Best Prices Guaranteed
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <FaCheckCircle className="text-yellow-400 text-2xl" />
              <span className="font-semibold">
                24×7 Customer Support
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <FaCheckCircle className="text-yellow-400 text-2xl" />
              <span className="font-semibold">
                Safe & Reliable Service
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <FaCheckCircle className="text-yellow-400 text-2xl" />
              <span className="font-semibold">
                100% Customer Satisfaction
              </span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
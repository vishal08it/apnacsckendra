"use client";

import Image from "next/image";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section>
      {/* Hero Banner */}
      <div className="relative h-[150px] md:h-[400px] lg:h-[450px]">

        {/* Background Image */}
        <Image
          src="/images/banner.jpeg"
          alt="Banner"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="absolute inset-0 flex items-center">

          <div className="max-w-7xl mx-auto w-full px-6">

            <div className="grid lg:grid-cols-2 gap-10 items-center">

              {/* Left Side */}
              <div className="text-white">

                <p className="text-yellow-400 text-lg md:text-xl font-bold mb-2">
                  हमारी सेवाएं
                </p>

                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                  APNA
                </h1>

                <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold text-red-500">
                  TOUR & TRAVEL
                </h2>

                <p className="mt-3 text-sm md:text-lg">
                  Dream • Explore • Discover
                </p>

                <p className="text-sm md:text-base">
                  Your Journey, Our Responsibility
                </p>

                {/* Buttons */}

                <div className="flex flex-wrap gap-3 mt-6">

                  <a
  href="tel:+919241741961"
  className="bg-yellow-400 hover:bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold transition inline-flex items-center justify-center"
>
  Book Now
</a>

                  <a
  href="tel:+919241741961"
  className="bg-blue-700 hover:bg-blue-800 px-5 py-2 rounded-lg flex items-center justify-center gap-2 transition"
>
  <FaPhoneAlt />
  Call
</a>

                  <a
                    href="https://wa.me/919241741961"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg flex items-center gap-2 transition"
                  >
                    <FaWhatsapp />
                    WhatsApp
                  </a>

                </div>

              </div>

              {/* Right Side */}

             <div className="grid grid-cols-3 gap-4">

  {/* Scorpio */}
  <div
    className="rounded-xl shadow-lg p-3 h-40 flex items-center justify-center"
    style={{
      background:
        "linear-gradient(90deg, #FF9933 0%, #FFD9BF 20%, #FFFFFF 50%, #D8F5D1 80%, #138808 100%)",
    }}
  >
    <Image
      src="/images/scorpio.png"
      alt="Scorpio"
      width={350}
      height={200}
      className="w-full h-32 object-contain hover:scale-110 transition duration-300"
    />
  </div>

  {/* Swift */}
  <div
    className="rounded-xl shadow-lg p-3 h-40 flex items-center justify-center"
    style={{
      background:
        "linear-gradient(90deg, #FF9933 0%, #FFD9BF 20%, #FFFFFF 50%, #D8F5D1 80%, #138808 100%)",
    }}
  >
    <Image
      src="/images/swift.png"
      alt="Swift"
      width={350}
      height={200}
      className="w-full h-32 object-contain hover:scale-110 transition duration-300"
    />
  </div>

  {/* Dzire */}
  <div
    className="rounded-xl shadow-lg p-3 h-40 flex items-center justify-center"
    style={{
      background:
        "linear-gradient(90deg, #FF9933 0%, #FFD9BF 20%, #FFFFFF 50%, #D8F5D1 80%, #138808 100%)",
    }}
  >
    <Image
      src="/images/dzire.png"
      alt="Dzire"
      width={350}
      height={200}
      className="w-full h-32 object-contain hover:scale-110 transition duration-300"
    />
  </div>

</div>

            </div>

          </div>

        </div>
      </div>

      {/* Features */}

      <div className="bg-blue-900 text-white">

        <div className="max-w-7xl mx-auto px-6 py-5">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 text-xl" />
              <span className="text-sm font-medium">
                Best Prices
              </span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 text-xl" />
              <span className="text-sm font-medium">
                24×7 Support
              </span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 text-xl" />
              <span className="text-sm font-medium">
                Safe Travel
              </span>
            </div>

            <div className="flex items-center justify-center gap-2">
              <FaCheckCircle className="text-yellow-400 text-xl" />
              <span className="text-sm font-medium">
                Trusted Service
              </span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
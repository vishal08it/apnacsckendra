"use client";

import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp, FaCarSide } from "react-icons/fa";

const vehicles = [
  {
    name: "Ertiga",
    image: "/images/dzire.png",
    seats: "7 Seater",
    fuel: "Petrol",
    bg: "from-orange-500 via-white to-green-600",
  },
  {
    name: "Maruti Swift Dzire",
    image: "/images/swift.png",
    seats: "5 Seater",
    fuel: "Petrol",
    bg: "from-orange-500 via-white to-green-600",
  },
  {
    name: "Mahindra Scorpio",
    image: "/images/scorpio.png",
    seats: "7 Seater",
    fuel: "Diesel",
    bg: "from-orange-500 via-white to-green-600",
  },
];

export default function Vehicles() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
            TOUR & TRAVEL
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-2">
            Comfortable • Safe • Affordable
          </p>
        </div>

        {/* Vehicle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {vehicles.map((vehicle, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Section */}
                <div
                  className={`bg-gradient-to-r ${vehicle.bg} h-52 sm:h-64 md:h-72 flex items-center justify-center p-4`}
                >
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    width={420}
                    height={250}
                    className="w-[90%] max-h-full object-contain transition duration-500 hover:scale-110"
                    priority
                  />
                </div>

                {/* Details */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-blue-900">
                    <FaCarSide className="text-lg sm:text-xl shrink-0" />
                    <h3 className="text-xl sm:text-2xl font-bold">
                      {vehicle.name}
                    </h3>
                  </div>

                  <div className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-sm sm:text-base text-gray-700">
                    <p>
                      <strong>Seats:</strong> {vehicle.seats}
                    </p>
                    <p>
                      <strong>Fuel:</strong> {vehicle.fuel}
                    </p>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-2 sm:mt-4">
                  <button className="bg-blue-900 hover:bg-blue-700 text-white py-2.5 sm:py-2 rounded-lg font-semibold text-sm sm:text-base transition flex items-center justify-center">
                    Book
                  </button>

                  <a
                    href="tel:+919876543210"
                    className="bg-orange-500 hover:bg-orange-600 text-white py-2.5 sm:py-2 rounded-lg flex items-center justify-center text-base sm:text-lg transition"
                  >
                    <FaPhoneAlt />
                  </a>

                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white py-2.5 sm:py-2 rounded-lg flex items-center justify-center text-base sm:text-lg transition"
                  >
                    <FaWhatsapp />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
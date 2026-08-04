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
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold text-blue-900">
            TOUR & TRAVEL
          </h2>

          <p className="text-gray-600 mt-2">
            Comfortable • Safe • Affordable
          </p>

        </div>

        {/* Vehicle Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {vehicles.map((vehicle, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >

              {/* Image Section */}

              <div
                className={`bg-gradient-to-r ${vehicle.bg} h-72 flex items-center justify-center`}
              >
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  width={420}
                  height={250}
                  className="w-[90%] h-auto object-contain transition duration-500 hover:scale-110"
                  priority
                />
              </div>

              {/* Details */}

              <div className="p-6">

                <div className="flex items-center gap-2 text-blue-900">

                  <FaCarSide className="text-xl" />

                  <h3 className="text-2xl font-bold">
                    {vehicle.name}
                  </h3>

                </div>

                <div className="mt-4 space-y-2 text-gray-700">

                  <p>
                    <strong>Seats:</strong> {vehicle.seats}
                  </p>

                  <p>
                    <strong>Fuel:</strong> {vehicle.fuel}
                  </p>

                </div>

                {/* Buttons */}

                <div className="grid grid-cols-3 gap-3 mt-6">

                  <button className="bg-blue-900 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition">
                    Book
                  </button>

                  <a
                    href="tel:+919876543210"
                    className="bg-orange-500 hover:bg-orange-600 text-white rounded-lg flex items-center justify-center"
                  >
                    <FaPhoneAlt />
                  </a>

                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white rounded-lg flex items-center justify-center"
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
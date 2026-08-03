"use client";

import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp, FaCarSide } from "react-icons/fa";

const vehicles = [
  {
    name: "Ertiga",
    image: "/images/dzire.AVIF",
    seats: "7 Seater",
    fuel: "Diesel",
    // price: "₹14 / KM",
  },
  {
    name: "Maruti Swift Dzire",
    image: "/images/swift.png",
    seats: "5 Seater",
    fuel: "Petrol",
    // price: "₹11 / KM",
  },
  {
    name: "Scorpio",
    image: "/images/scorpio.jpg",
    seats: "5 Seater",
    fuel: "Petrol",
    // price: "₹12 / KM",
  },
];

export default function Vehicles() {
  return (
    <section className="py-20 bg-slate-100">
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

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {vehicles.map((vehicle, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
            >

              {/* Image */}

              <div className="relative h-56 bg-gray-100">

                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  fill
                  className="object-contain p-5"
                />

              </div>

              {/* Body */}

              <div className="p-6">

                <div className="flex items-center gap-2 text-blue-900">

                  <FaCarSide className="text-xl" />

                  <h3 className="text-2xl font-bold">
                    {vehicle.name}
                  </h3>

                </div>

                <div className="mt-5 space-y-2 text-gray-600">

                  <p>
                    <strong>Seats:</strong> {vehicle.seats}
                  </p>

                  <p>
                    <strong>Fuel:</strong> {vehicle.fuel}
                  </p>

                  {/* <p>
                    <strong>Fare:</strong> {vehicle.price}
                  </p> */}

                </div>

                {/* Buttons */}

                <div className="grid grid-cols-3 gap-3 mt-8">

                  <button className="bg-blue-900 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold">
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
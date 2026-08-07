"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  FaCar,
  FaPlaneDeparture,
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaClock,
  FaShieldAlt,
  FaUserTie,
  FaMoneyBillWave,
  FaRoute,
} from "react-icons/fa";

// Travel Destinations / Locations Data with Multiple Images for Slider
const destinations = [
  {
    name: "Local Sasaram & Rohtas Sightseeing",
    description: "Sher Shah Suri Tomb, Rohtasgarh Fort, Manjhar Kund, and local temples.",
    images: ["/images/8.jpg", "/images/7.jpg", "/images/5.jpg","/images/6.jpg","/images/gallery4.jpg"],
    tag: "Local Sightseeing",
  },
  {
    name: "Outstation Trips & Pilgrimage",
    description: "Varanasi, Bodh Gaya, Patna, Gaya, Ayodhya, and Prayagraj tour packages.",
    images: ["/images/10.jpg", "/images/11.jpg", "/images/9.jpg", "/images/gallery2.jpg",],
    tag: "Popular Outstation",
  },
  {
    name: "Airport & Railway Station Transfer",
    description: "Pick-up and drop services for Gaya Airport, Patna Airport, and Dehri On Sone.",
    images: ["/images/12.jpg", "/images/13.jpg", "/images/14.jpg","/images/15.jpg",],
    tag: "24/7 Transfer",
  },
  {
    name: "Family Vacations & Event Travel",
    description: "Spacious vehicles for wedding events, family outings, and group holiday tours.",
    images: ["/images/16.jpg", "/images/17.jpg", "/images/18.jpg","/images/19.jpg"],
    tag: "Group Travel",
  },
];

// Reusable Image Slider Component for Location Cards
function LocationImageSlider({ images, altName }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Cycles every 3 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative h-48 sm:h-52 w-full overflow-hidden">
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={img}
            alt={`${altName} slide ${idx + 1}`}
            fill
            className="object-cover group-hover:scale-110 transition duration-700"
          />
        </div>
      ))}

      {/* Slide Indicators / Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-5 bg-yellow-400" : "w-1.5 bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// Available Vehicles Data
const vehicleFleet = [
  {
    name: "SCORPIO",
    tagline: "Spacious • Powerful • Reliable",
    seats: "7+1 Seater",
    idealFor: "Outstation & Family Trips",
    image: "/images/scorpio.png",
  },
  {
    name: "SWIFT DZIRE",
    tagline: "Stylish • Smooth • Efficient",
    seats: "4+1 Seater",
    idealFor: "Quick City Rides & Small Tours",
    image: "/images/swift.png",
  },
  {
    name: "ERTIGA",
    tagline: "Comfortable • Economical • Trusted",
    seats: "7+1 Seater",
    idealFor: "Long Highway Trips & Transfers",
    image: "/images/dzire.png",
  },
];

// Travel Services Offered
const travelServices = [
  {
    icon: FaCar,
    title: "Local & Outstation Taxi",
    desc: "One-way and round-trip taxi service for all major cities and local spots.",
  },
  {
    icon: FaPlaneDeparture,
    title: "Airport & Station Pick/Drop",
    desc: "Punctual airport transfers to Gaya and Patna airports 24 hours a day.",
  },
  {
    icon: FaMapMarkedAlt,
    title: "Customized Tour Packages",
    desc: "Tailor-made tour plans for religious sites, hill stations, and heritage trips.",
  },
  {
    icon: FaRoute,
    title: "Wedding & Event Cars",
    desc: "Premium car bookings for marriages, corporate functions, and family events.",
  },
];

// Service Highlights
const highlights = [
  { icon: FaUserTie, title: "Experienced Drivers" },
  { icon: FaShieldAlt, title: "Safe & Secure Journey" },
  { icon: FaClock, title: "On-Time Service" },
  { icon: FaMoneyBillWave, title: "Affordable Fares" },
];

export default function TourAndTravelPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 py-10 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">

          {/* ================= HERO & TITLE SECTION ================= */}
          <div className="text-center">
            <span className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
              Dream • Explore • Discover
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-[0_0_25px_#facc15] mt-4">
              APNA TOUR & TRAVEL
            </h1>

            <div className="w-32 sm:w-44 h-1 bg-gradient-to-r from-cyan-400 via-yellow-400 to-orange-500 mx-auto rounded-full mt-3 sm:mt-5"></div>

            <p className="text-gray-300 mt-4 text-base sm:text-xl font-medium max-w-2xl mx-auto">
              Safe • Comfortable • Affordable Journey Across Bihar and All India
            </p>
          </div>

          {/* ================= LOCATIONS & DESTINATIONS WITH AUTOMATIC SLIDER ================= */}
          <section>
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-cyan-300">
                Explore Top Locations & Packages
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-2">
                Popular destinations with auto-rotating gallery previews
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {destinations.map((dest, index) => (
                <div
                  key={index}
                  className="group bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] hover:scale-105 hover:border-yellow-400 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Container with Automatic Multi-Image Slider */}
                  <div className="relative">
                    <LocationImageSlider images={dest.images} altName={dest.name} />
                    <span className="absolute top-3 left-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold text-xs px-3 py-1 rounded-full shadow-md z-20">
                      {dest.tag}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-white font-bold text-lg sm:text-xl mb-2 group-hover:text-yellow-300 transition">
                        {dest.name}
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                        {dest.description}
                      </p>
                    </div>

                    <a
                      href="tel:+919241741961"
                      className="mt-5 inline-flex items-center justify-center gap-2 w-full bg-blue-600/80 hover:bg-blue-600 text-white font-semibold py-2.5 rounded-xl text-xs sm:text-sm transition"
                    >
                      <FaPhoneAlt className="text-yellow-400 text-xs" /> Book This Location
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= OUR VEHICLE FLEET ================= */}
          <section className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-yellow-300">
                Our Fleet of Vehicles
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-2">
                Well-maintained, AC vehicles with clean interiors and verified drivers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {vehicleFleet.map((v, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-5 text-center flex flex-col items-center justify-between shadow-xl border border-white/20 hover:scale-105 transition duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,153,51,0.2) 0%, rgba(255,255,255,0.1) 50%, rgba(19,136,8,0.2) 100%)",
                  }}
                >
                  <div className="w-full h-36 sm:h-44 relative flex items-center justify-center mb-3">
                    <Image
                      src={v.image}
                      alt={v.name}
                      width={300}
                      height={180}
                      className="w-full h-full object-contain hover:scale-110 transition duration-300"
                    />
                  </div>

                  <div>
                    <h3 className="text-yellow-300 font-extrabold text-2xl tracking-wide">
                      {v.name}
                    </h3>
                    <p className="text-white text-xs sm:text-sm mt-1 font-semibold">
                      {v.tagline}
                    </p>
                    <div className="mt-3 flex justify-center gap-2">
                      <span className="bg-black/40 text-cyan-300 text-xs px-3 py-1 rounded-full border border-cyan-400/30">
                        {v.seats}
                      </span>
                      <span className="bg-black/40 text-yellow-300 text-xs px-3 py-1 rounded-full border border-yellow-400/30">
                        {v.idealFor}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= TRAVEL SERVICES DETAILS ================= */}
          <section>
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Our Travel Services
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-2">
                Everything you need for a smooth and comfortable trip
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {travelServices.map((service, idx) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 flex items-start gap-4 hover:border-cyan-400 transition duration-300"
                  >
                    <div className="p-4 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 text-black text-2xl shrink-0 shadow-lg">
                      <IconComponent />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg sm:text-xl mb-1">
                        {service.title}
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================= HIGHLIGHTS BAR ================= */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-blue-900/40 border border-cyan-400/40 rounded-xl p-4 text-center flex flex-col items-center justify-center gap-2 text-white"
                >
                  <IconComp className="text-yellow-400 text-2xl" />
                  <span className="text-xs sm:text-sm font-semibold">
                    {item.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ================= CALL TO ACTION / BOOKING ================= */}
          <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-6 sm:p-10 text-black flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
            <div>
              <span className="bg-black text-yellow-400 font-extrabold text-xs px-3 py-1 rounded-full uppercase">
                24x7 Travel Booking
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-black mt-2">
                Ready to Book Your Ride?
              </h3>
              <p className="text-slate-900 text-sm sm:text-base font-semibold mt-1">
                Call us now for the best rates and instant confirmation!
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0 w-full sm:w-auto">
              <a
                href="tel:+919241741961"
                className="bg-black hover:bg-slate-900 text-white font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 transition hover:scale-105 shadow-lg text-sm sm:text-base w-full sm:w-auto"
              >
                <FaPhoneAlt className="text-yellow-400" /> Call +91 9241741961
              </a>
              <a
                href="https://wa.me/919241741961"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 transition hover:scale-105 shadow-lg text-sm sm:text-base w-full sm:w-auto"
              >
                <FaWhatsapp className="text-white text-lg" /> WhatsApp Booking
              </a>
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}
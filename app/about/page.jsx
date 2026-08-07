import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  FaCheckCircle,
  FaAward,
  FaUsers,
  FaLaptopHouse,
  FaCar,
  FaMapMarkedAlt,
  FaPlaneDeparture,
  FaPhoneAlt,
} from "react-icons/fa";

export default function AboutPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 py-12 sm:py-16 md:py-20 px-4 sm:px-6">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-10 sm:mb-16">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-[0_0_25px_#38bdf8] leading-tight">
              ABOUT APNA CSC KENDRA
            </h1>

            <div className="w-32 sm:w-44 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mx-auto rounded-full mt-3 sm:mt-5"></div>

            <p className="text-gray-300 mt-4 sm:mt-6 text-base sm:text-lg md:text-xl">
              Digital India • Trusted Services • Customer Satisfaction
            </p>
          </div>

          {/* Main Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.45)] hover:scale-[1.01] transition duration-500">

            {/* Left Image */}
            <div className="relative mb-6 lg:mb-0">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/2.jpg"
                  alt="APNA CSC KENDRA"
                  width={700}
                  height={700}
                  className="w-full h-[320px] sm:h-[420px] md:h-[500px] object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div className="absolute -bottom-5 sm:-bottom-6 left-4 sm:left-8 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-xl text-xs sm:text-sm md:text-base">
                ⭐ Trusted Digital Service Center
              </div>
            </div>

            {/* Right Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-cyan-300 mb-4 sm:mb-8">
                Welcome to APNA CSC KENDRA
              </h2>

              <p className="text-gray-200 text-base sm:text-lg leading-relaxed sm:leading-9 mb-4 sm:mb-6">
                Welcome to <span className="font-bold text-yellow-300">APNA CSC KENDRA</span> –
                your trusted destination for Digital India and Government Services.
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed sm:leading-9 mb-4 sm:mb-6">
                We are committed to providing fast, reliable, and transparent
                services to our customers. Our mission is to make government
                and digital services easily accessible to everyone under one roof.
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed sm:leading-9 mb-4 sm:mb-6">
                At APNA CSC KENDRA, we believe in customer satisfaction,
                accuracy, and timely service. Whether you need certificates,
                PAN card services, passport assistance, Aadhaar-related
                services, or online applications, our experienced team is
                here to help.
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed sm:leading-9 mb-8 sm:mb-10">
                We are proud to serve thousands of satisfied customers
                with honesty, professionalism, and dedication.
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="bg-blue-700/30 rounded-2xl p-4 sm:p-5 border border-cyan-400 hover:scale-105 transition">
                  <FaCheckCircle className="text-green-400 text-2xl sm:text-3xl mb-2 sm:mb-3" />
                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Fast Service
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                    Quick and reliable online government services.
                  </p>
                </div>

                <div className="bg-blue-700/30 rounded-2xl p-4 sm:p-5 border border-cyan-400 hover:scale-105 transition">
                  <FaAward className="text-yellow-400 text-2xl sm:text-3xl mb-2 sm:mb-3" />
                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Trusted Center
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                    Honest, transparent, and customer-focused support.
                  </p>
                </div>

                <div className="bg-blue-700/30 rounded-2xl p-4 sm:p-5 border border-cyan-400 hover:scale-105 transition">
                  <FaUsers className="text-pink-400 text-2xl sm:text-3xl mb-2 sm:mb-3" />
                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Happy Customers
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                    Thousands of satisfied customers trust us.
                  </p>
                </div>

                <div className="bg-blue-700/30 rounded-2xl p-4 sm:p-5 border border-cyan-400 hover:scale-105 transition">
                  <FaLaptopHouse className="text-cyan-300 text-2xl sm:text-3xl mb-2 sm:mb-3" />
                  <h3 className="text-white font-bold text-lg sm:text-xl">
                    Digital India
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                    All digital and government services under one roof.
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* ================= TOUR & TRAVEL ================= */}
          <div className="mt-16 sm:mt-24">

            <div className="text-center mb-10 sm:mb-16">
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-[0_0_25px_#facc15] leading-tight">
                APNA TOUR & TRAVEL
              </h1>

              <div className="w-32 sm:w-40 h-1 bg-gradient-to-r from-cyan-400 via-yellow-400 to-orange-500 mx-auto rounded-full mt-3 sm:mt-5"></div>

              <p className="text-gray-300 mt-4 sm:mt-6 text-base sm:text-lg md:text-xl">
                Safe • Comfortable • Affordable Journey
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.45)] hover:scale-[1.01] transition-all duration-500">

              {/* Left Content */}
              <div className="order-2 lg:order-1">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-300 mb-4 sm:mb-8">
                  Welcome to APNA TOUR & TRAVEL
                </h2>

                <p className="text-gray-200 text-base sm:text-lg leading-relaxed sm:leading-9 mb-4 sm:mb-6">
                  Welcome to <span className="text-yellow-300 font-bold">APNA TOUR & TRAVEL</span> –
                  your trusted travel partner for safe, comfortable, and affordable journeys.
                </p>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed sm:leading-9 mb-4 sm:mb-6">
                  We provide reliable taxi and tour services for local travel,
                  outstation trips, airport transfers, railway station pickups,
                  family vacations, business travel, and special occasions.
                </p>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed sm:leading-9 mb-4 sm:mb-6">
                  Our fleet of well-maintained vehicles and experienced drivers
                  ensures every journey is smooth, secure, and enjoyable.
                </p>

                <p className="text-gray-300 text-base sm:text-lg leading-relaxed sm:leading-9 mb-8 sm:mb-10">
                  Your comfort, safety, and satisfaction are always our top priorities.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="bg-orange-500/20 rounded-2xl p-4 sm:p-5 border border-yellow-400 hover:scale-105 transition">
                    <FaCar className="text-3xl sm:text-4xl text-yellow-300 mb-2 sm:mb-3" />
                    <h3 className="text-white font-bold text-lg sm:text-xl">Taxi Service</h3>
                    <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                      Local & Outstation Taxi Booking
                    </p>
                  </div>

                  <div className="bg-orange-500/20 rounded-2xl p-4 sm:p-5 border border-yellow-400 hover:scale-105 transition">
                    <FaPlaneDeparture className="text-3xl sm:text-4xl text-cyan-300 mb-2 sm:mb-3" />
                    <h3 className="text-white font-bold text-lg sm:text-xl">
                      Airport Transfer
                    </h3>
                    <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                      Pickup & Drop Service
                    </p>
                  </div>

                  <div className="bg-orange-500/20 rounded-2xl p-4 sm:p-5 border border-yellow-400 hover:scale-105 transition">
                    <FaMapMarkedAlt className="text-3xl sm:text-4xl text-green-400 mb-2 sm:mb-3" />
                    <h3 className="text-white font-bold text-lg sm:text-xl">
                      Tour Packages
                    </h3>
                    <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                      Family & Holiday Tours
                    </p>
                  </div>

                  <div className="bg-orange-500/20 rounded-2xl p-4 sm:p-5 border border-yellow-400 hover:scale-105 transition">
                    <FaPhoneAlt className="text-3xl sm:text-4xl text-pink-400 mb-2 sm:mb-3" />
                    <h3 className="text-white font-bold text-lg sm:text-xl">
                      24×7 Booking
                    </h3>
                    <p className="text-gray-300 text-xs sm:text-sm mt-1 sm:mt-2">
                      Call Anytime for Booking
                    </p>
                  </div>
                </div>

                <div className="text-center sm:text-left">
                  <a
                    href="tel:+919241741961"
                    className="inline-block mt-8 sm:mt-10 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-xl hover:scale-110 transition duration-300 text-sm sm:text-base"
                  >
                    📞 Book Your Ride
                  </a>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative order-1 lg:order-2 mb-6 lg:mb-0">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
                  <Image
                    src="/images/dzire.png"
                    alt="APNA TOUR & TRAVEL"
                    width={700}
                    height={600}
                    className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="absolute -bottom-5 sm:-bottom-6 left-4 sm:left-8 bg-gradient-to-r from-cyan-400 to-blue-600 text-white font-bold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-xl text-xs sm:text-sm md:text-base">
                  🚗 Safe & Comfortable Journey
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}
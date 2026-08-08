import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import {
  FaFingerprint,
  FaIdCard,
  FaFileAlt,
  FaGlobe,
  FaReceipt,
  FaAddressCard,
  FaPassport,
  FaPrint,
  FaHeartbeat,
  FaFileContract,
  FaUserCheck,
  FaCertificate,
  FaCamera,
  FaShieldAlt,
  FaCar,
  FaUserTie,
  FaClock,
  FaMapMarkedAlt,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";

// CSC Services extracted from Banner
const cscServices = [
  {
    icon: FaFingerprint,
    title: "आधार से पैसे निकासी",
    subtitle: "AEPS Cash Withdrawal",
    color: "from-purple-600 to-indigo-600",
  },
  {
    icon: FaIdCard,
    title: "वोटर आईडी / पैन कार्ड",
    subtitle: "Voter ID & PAN Card",
    color: "from-blue-600 to-cyan-600",
  },
  {
    icon: FaFileAlt,
    title: "दाखिल-खारिज",
    subtitle: "Land Mutation Services",
    color: "from-emerald-600 to-teal-600",
  },
  {
    icon: FaAddressCard,
    title: "आधार कार्ड सेवाएं",
    subtitle: "Aadhaar Related Services",
    color: "from-red-600 to-orange-600",
  },
  {
    icon: FaGlobe,
    title: "ऑनलाइन फॉर्म",
    subtitle: "All Government & Jobs Form",
    color: "from-blue-700 to-sky-600",
  },
  {
    icon: FaReceipt,
    title: "ऑनलाइन रसीद",
    subtitle: "Land & Property Receipt",
    color: "from-amber-600 to-yellow-600",
  },
  {
    icon: FaAddressCard,
    title: "ड्राइविंग लाइसेंस",
    subtitle: "Driving License Services",
    color: "from-green-600 to-emerald-600",
  },
  {
    icon: FaPassport,
    title: "पासपोर्ट",
    subtitle: "Passport Application",
    color: "from-cyan-600 to-blue-600",
  },
  {
    icon: FaPrint,
    title: "फोटो कॉपी / प्रिंटआउट",
    subtitle: "Photocopy & Printing",
    color: "from-lime-600 to-green-600",
  },
  {
    icon: FaHeartbeat,
    title: "आयुष्मान कार्ड",
    subtitle: "Ayushman Bharat Card",
    color: "from-sky-600 to-blue-700",
  },
  {
    icon: FaFileContract,
    title: "परिमार्जन प्लस",
    subtitle: "Parimarjan Plus Services",
    color: "from-orange-600 to-amber-600",
  },
  {
    icon: FaUserCheck,
    title: "पेंशन e-KYC",
    subtitle: "Pensioner e-KYC Verification",
    color: "from-indigo-600 to-purple-600",
  },
  {
    icon: FaCertificate,
    title: "जाति, आय, निवास",
    subtitle: "Caste, Income & Residence Cert.",
    color: "from-pink-600 to-rose-600",
  },
  {
    icon: FaCamera,
    title: "लेमिनेशन / पासपोर्ट फोटो",
    subtitle: "Lamination & Instant Photos",
    color: "from-teal-600 to-cyan-600",
  },
  {
    icon: FaShieldAlt,
    title: "कार / बाइक बीमा",
    subtitle: "Vehicle Insurance",
    color: "from-red-600 to-pink-600",
  },
];

// Travel Vehicles extracted from Banner
const vehicles = [
  {
    name: "SCORPIO",
    tagline: "Spacious • Powerful • Reliable",
    image: "/images/scorpio.png",
  },
  {
    name: "SWIFT DZIRE",
    tagline: "Stylish • Smooth • Efficient",
    image: "/images/swift.png",
  },
  {
    name: "ERTIGA",
    tagline: "Comfortable • Economical • Trusted",
    image: "/images/dzire.png",
  },
];

// Travel Features extracted from Banner
const travelFeatures = [
  { icon: FaUserTie, title: "Experienced Drivers" },
  { icon: FaShieldAlt, title: "Safe & Secure" },
  { icon: FaClock, title: "On Time Service" },
  { icon: FaMapMarkedAlt, title: "Local & Outstation Trips" },
  { icon: FaMoneyBillWave, title: "Affordable Fares" },
];

export default function ServicesPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 py-10 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">

          {/* ================= SECTION 1: CSC SERVICES ================= */}
          <section>
            {/* Header */}
            <div className="text-center mb-10 sm:mb-16">
              <span className="bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                हमारी सेवाएं • OUR SERVICES
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-[0_0_25px_#38bdf8] mt-4">
                APNA CSC KENDRA
              </h1>
              <div className="w-32 sm:w-44 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mx-auto rounded-full mt-3 sm:mt-5"></div>
              <p className="text-yellow-300 font-semibold mt-4 text-base sm:text-xl">
                ★ सभी सरकारी सेवाएं – एक ही जगह ★
              </p>
            </div>

            {/* Grid Container */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
              {cscServices.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={index}
                    className="group bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-5 hover:scale-[1.03] hover:border-cyan-400 transition-all duration-300 shadow-lg flex items-center gap-4"
                  >
                    <div
                      className={`p-4 rounded-xl bg-gradient-to-br ${service.color} text-white text-2xl sm:text-3xl shrink-0 shadow-md group-hover:scale-110 transition duration-300`}
                    >
                      <IconComponent />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg sm:text-xl group-hover:text-cyan-300 transition">
                        {service.title}
                      </h3>
                      <p className="text-gray-300 text-xs sm:text-sm mt-0.5">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================= SECTION 2: TOUR & TRAVEL ================= */}
          <section className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            {/* Header */}
            <div className="text-center mb-10 sm:mb-14">
              <span className="bg-orange-500/20 text-orange-300 border border-orange-400/40 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-widest">
                Dream • Explore • Discover
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white drop-shadow-[0_0_25px_#facc15] mt-4">
                APNA TOUR & TRAVEL
              </h2>
              <p className="text-gray-300 italic text-sm sm:text-lg mt-2">
                "Your Journey, Our Responsibility"
              </p>
              <div className="w-32 sm:w-40 h-1 bg-gradient-to-r from-cyan-400 via-yellow-400 to-orange-500 mx-auto rounded-full mt-3"></div>
            </div>

            {/* Vehicles Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
              {vehicles.map((v, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-4 sm:p-5 text-center flex flex-col items-center justify-between shadow-xl border border-white/20 hover:scale-105 transition duration-300"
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
                    <p className="text-gray-200 text-xs sm:text-sm mt-1 font-medium">
                      {v.tagline}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Travel Features Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 mb-10">
              {travelFeatures.map((feat, idx) => {
                const FeatIcon = feat.icon;
                return (
                  <div
                    key={idx}
                    className="bg-blue-900/40 border border-cyan-400/40 rounded-xl p-3 text-center flex flex-col items-center justify-center gap-2 text-white"
                  >
                    <FeatIcon className="text-yellow-400 text-2xl" />
                    <span className="text-xs sm:text-sm font-semibold">
                      {feat.title}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Booking Call-to-Action Card */}
            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-6 sm:p-8 text-black flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
              <div>
                <span className="bg-black text-yellow-400 font-extrabold text-xs px-3 py-1 rounded-full uppercase">
                  Book Now
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-black mt-2">
                  Call Us for Best Deals & Hassle-Free Booking!
                </h3>
                <p className="text-slate-900 text-sm sm:text-base font-semibold mt-1">
                  Your Destination, Our Passion – Travel with Trust
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href="tel:+919241741961"
                  className="bg-black hover:bg-slate-900 text-white font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 transition hover:scale-105 shadow-lg text-sm sm:text-base"
                >
                  <FaPhoneAlt className="text-yellow-400" /> +91 9241741961
                </a>
                <a
                  href="https://wa.me/919241741961"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3.5 rounded-xl flex items-center gap-2 transition hover:scale-105 shadow-lg text-sm sm:text-base"
                >
                  <FaWhatsapp className="text-white text-lg" /> WhatsApp
                </a>
              </div>
            </div>
          </section>

        </div>
      </div>
      <Footer />
    </>
  );
}
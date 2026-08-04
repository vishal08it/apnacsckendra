"use client";

import {
  FaIdCard,
  FaPassport,
  FaCar,
  FaPrint,
  FaUniversity,
  FaShieldAlt,
  FaFileAlt,
  FaFingerprint,
  FaUserCheck,
  FaMoneyCheckAlt,
  FaHome,
  FaGlobe,
} from "react-icons/fa";

const services = [
  {
    title: "Aadhaar Card",
    icon: <FaFingerprint />,
    color: "bg-red-500",
  },
  {
    title: "PAN Card",
    icon: <FaIdCard />,
    color: "bg-blue-600",
  },
  {
    title: "Voter ID",
    icon: <FaUserCheck />,
    color: "bg-purple-600",
  },
  {
    title: "Passport",
    icon: <FaPassport />,
    color: "bg-green-600",
  },
  {
    title: "Driving Licence",
    icon: <FaCar />,
    color: "bg-yellow-500",
  },
  {
    title: "Online Form",
    icon: <FaGlobe />,
    color: "bg-indigo-600",
  },
  {
    title: "Photo Copy",
    icon: <FaPrint />,
    color: "bg-pink-600",
  },
  {
    title: "Lamination",
    icon: <FaFileAlt />,
    color: "bg-orange-500",
  },
  {
    title: "Income Certificate",
    icon: <FaMoneyCheckAlt />,
    color: "bg-teal-600",
  },
  {
    title: "Caste Certificate",
    icon: <FaUniversity />,
    color: "bg-cyan-600",
  },
  {
    title: "Residence Certificate",
    icon: <FaHome />,
    color: "bg-emerald-600",
  },
  {
    title: "Insurance",
    icon: <FaShieldAlt />,
    color: "bg-rose-600",
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold text-blue-900">
            OUR SERVICES
          </h2>

          <p className="text-gray-500 mt-2">
            CSC & Online Digital Services
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 border overflow-hidden"
            >

              <div
                className={`${service.color} h-20 flex items-center justify-center text-white text-4xl`}
              >
                {service.icon}
              </div>

              <div className="p-5 text-center">

                <h3 className="font-bold text-lg text-gray-800">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Fast, Secure & Reliable Service
                </p>

               <button
  onClick={() => (window.location.href = "tel:+919241741961")}
  className="mt-5 bg-blue-900 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
>
  Apply Now
</button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white">

      {/* Top Section */}

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              APNA CSC KENDRA
            </h2>

            <p className="text-gray-300 leading-7">
              We provide Tour & Travel services, Aadhaar, PAN Card,
              Passport, Online Forms, Insurance, Banking, Ticket Booking,
              Printing, Lamination and all Digital CSC Services.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="bg-blue-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="bg-pink-600 hover:bg-pink-500 w-10 h-10 rounded-full flex items-center justify-center"
              >
                <FaInstagram />
              </a>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                className="bg-green-600 hover:bg-green-500 w-10 h-10 rounded-full flex items-center justify-center"
              >
                <FaWhatsapp />
              </a>

              <a
                href="#"
                className="bg-red-600 hover:bg-red-500 w-10 h-10 rounded-full flex items-center justify-center"
              >
                <FaYoutube />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-bold mb-5 text-yellow-400">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link href="/" className="hover:text-yellow-400">
                  Home
                </Link>
              </li>

              <li>
                <Link href="#services" className="hover:text-yellow-400">
                  Services
                </Link>
              </li>

              <li>
                <Link href="#gallery" className="hover:text-yellow-400">
                  Gallery
                </Link>
              </li>

              <li>
                <Link href="#contact" className="hover:text-yellow-400">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-2xl font-bold mb-5 text-yellow-400">
              Our Services
            </h3>

            <ul className="space-y-3 text-gray-300">

              <li>✔ Aadhaar Services</li>
              <li>✔ PAN Card</li>
              <li>✔ Passport</li>
              <li>✔ Driving Licence</li>
              <li>✔ Railway Ticket</li>
              <li>✔ Flight Ticket</li>
              <li>✔ Tour & Travel</li>
              <li>✔ Insurance</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold mb-5 text-yellow-400">
              Contact Info
            </h3>

            <div className="space-y-4">

              <div className="flex gap-3">
                <FaPhoneAlt className="text-yellow-400 mt-1" />
                <span>+91 9241741961</span>
              </div>

              <div className="flex gap-3">
                <FaEnvelope className="text-yellow-400 mt-1" />
                <span>apnacsc1989@gmail.com</span>
              </div>

              <div className="flex gap-3">
                <FaMapMarkerAlt className="text-yellow-400 mt-1" />
                <span>
                  <p>
                    Apna CSC Kendra,<br />
                    Shop no-19 opposite of SBI bank kuraich Mahavir Asthan,<br />
                    Sasaram, Rohtas,<br />
                    Bihar - 821115
                  </p>
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-blue-800">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-300 text-center">
            © {new Date().getFullYear()} APNA CSC KENDRA.
            All Rights Reserved.
          </p>

          <a
            href="#"
            className="mt-4 md:mt-0 bg-yellow-500 hover:bg-yellow-600 text-black p-3 rounded-full"
          >
            <FaArrowUp />
          </a>

        </div>

      </div>

    </footer>
  );
}
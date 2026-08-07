"use client";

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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">

          {/* Company */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-yellow-400 mb-3 sm:mb-4">
              APNA CSC KENDRA
            </h2>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              We provide Tour & Travel services, Aadhaar, PAN Card,
              Passport, Online Forms, Insurance, Banking, Ticket Booking,
              Printing, Lamination and all Digital CSC Services.
            </p>

            <div className="flex gap-3 sm:gap-4 mt-5 sm:mt-6">
             <a
  href="https://www.facebook.com/profile.php?id=61587161923336"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-blue-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition"
  aria-label="Facebook"
>
  <FaFacebookF />
</a>

              <a
  href="https://www.instagram.com/apna_csckendra?igsh=NWFlMnVrd2R4MTFn"
  onClick={(e) => {
    e.preventDefault();
    window.open(
      'https://www.instagram.com/apna_csckendra?igsh=NWFlMnVrd2R4MTFn',
      'InstagramPopup',
      'width=600,height=700,scrollbars=yes,resizable=yes'
    );
  }}
  className="bg-pink-600 hover:bg-pink-500 w-10 h-10 rounded-full flex items-center justify-center transition"
  aria-label="Instagram"
>
  <FaInstagram />
</a>

              <a
                href="https://wa.me/919241741961"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-500 w-10 h-10 rounded-full flex items-center justify-center transition"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>

            <a
  href="https://www.youtube.com/@Apnacsccenter92"
  onClick={(e) => {
    e.preventDefault();
    window.open(
      'https://www.youtube.com/@Apnacsccenter92',
      'YouTubePopup',
      'width=800,height=700,scrollbars=yes,resizable=yes'
    );
  }}
  className="bg-red-600 hover:bg-red-500 w-10 h-10 rounded-full flex items-center justify-center transition"
  aria-label="YouTube"
>
  <FaYoutube />
</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 text-yellow-400">
              Quick Links
            </h3>

            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base">
              <li>
                <Link href="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/services" className="hover:text-yellow-400 transition">
                  Services
                </Link>
              </li>

              <li>
                <Link href="/gallery" className="hover:text-yellow-400 transition">
                  Gallery
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-yellow-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 text-yellow-400">
              Our Services
            </h3>

            <ul className="space-y-2 sm:space-y-3 text-gray-300 text-sm sm:text-base">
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
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-5 text-yellow-400">
              Contact Info
            </h3>

            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base">
              <div className="flex gap-3 items-start">
                <FaPhoneAlt className="text-yellow-400 mt-1 shrink-0" />
                <span>+91 9241741961,9963291796</span>
              </div>

              <div className="flex gap-3 items-start">
                <FaEnvelope className="text-yellow-400 mt-1 shrink-0" />
                <span className="break-all">apnacsc1989@gmail.com</span>
              </div>

              <div className="flex gap-3 items-start">
                <FaMapMarkerAlt className="text-yellow-400 mt-1 shrink-0" />
                <div>
                  <p className="leading-relaxed">
                    Apna CSC Kendra,<br />
                    Shop no-19 opposite of SBI bank kuraich Mahavir Asthan,<br />
                    Sasaram, Rohtas,<br />
                    Bihar - 821115
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
          <p className="text-gray-300 text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} APNA CSC KENDRA. All Rights Reserved.
          </p>

          <a
            href="#"
            className="bg-yellow-500 hover:bg-yellow-600 text-black p-2.5 sm:p-3 rounded-full transition"
            aria-label="Back to top"
          >
            <FaArrowUp className="text-sm sm:text-base" />
          </a>
        </div>
      </div>

    </footer>
  );
}
"use client";

import Image from "next/image";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
            CONTACT US
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-yellow-500 mx-auto mt-2 sm:mt-3 rounded-full"></div>

          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600">
            Get in touch with Apna CSC Kendra & Tour & Travel
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">

          {/* Left Side */}
          <div className="bg-white rounded-2xl shadow-xl p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-6 sm:mb-8">
                Contact Information
              </h3>

              <div className="space-y-5 sm:space-y-6 text-sm sm:text-base">

                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                  <div className="bg-blue-900 text-white p-3 sm:p-4 rounded-full shrink-0 mt-0.5 sm:mt-0 text-sm sm:text-base">
                    <FaPhoneAlt />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-600">+91 9241741961</p>
                    <p className="text-gray-600">+91 9963291796</p>
                  </div>
                </div>

                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                  <div className="bg-green-600 text-white p-3 sm:p-4 rounded-full shrink-0 mt-0.5 sm:mt-0 text-sm sm:text-base">
                    <FaWhatsapp />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                    <p className="text-gray-600">+91 9241741961</p>
                  </div>
                </div>

                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                  <div className="bg-red-600 text-white p-3 sm:p-4 rounded-full shrink-0 mt-0.5 sm:mt-0 text-sm sm:text-base">
                    <FaEnvelope />
                  </div>

                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600 break-all">apnacsc1989@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-yellow-500 text-white p-3 sm:p-4 rounded-full shrink-0 mt-1 text-sm sm:text-base">
                    <FaMapMarkerAlt />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-600 leading-relaxed">
                      Apna CSC Kendra,<br />
                      Shop no-19 opposite of SBI bank kuraich Mahavir Asthan,<br />
                      Sasaram, Rohtas,<br />
                      Bihar - 821115
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10">
              <a
                href="tel:+919241741961"
                className="flex-1 bg-blue-900 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-sm sm:text-base"
              >
                Call Now
              </a>

              <a
                href="https://wa.me/919241741961"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-green-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-green-700 transition text-sm sm:text-base"
              >
                WhatsApp
              </a>
            </div>
          </div>

         <div className="flex items-center justify-center py-6">
  <div className="relative bg-[#341F7B]/50 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border-4 border-[#C198E2]/60 overflow-hidden group">
  {/* Dynamic Background Glows */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#1264CD]/30 to-[#AE35C2]/30 opacity-60 pointer-events-none"></div>

  <Image
    src="/images/20.png"
    alt="Apna CSC Kendra 3D Kiosk"
    width={1000} // Set for the higher resolution image
    height={1000}
    priority
    className="relative z-10 w-[500px] sm:w-[600px] md:w-[680px] h-auto rounded-xl object-contain transition-transform duration-300 group-hover:scale-105"
  />

  {/* Internal Frame Glow */}
  <div className="absolute inset-0 rounded-3xl ring-2 ring-[#C198E2]/40 pointer-events-none z-20"></div>
</div>
</div>

        </div>

        {/* Google Map */}
        <div className="mt-10 sm:mt-16">
          <iframe
            title="Apna CSC Kendra Location"
            src="https://www.google.com/maps?q=Apna+CSC+Kendra+Shop+No+19+Opposite+SBI+Bank+Mahavir+Asthan+Mohaddiganj+Sasaram+Bihar+821115&output=embed"
            width="100%"
            height="350"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl shadow-xl border-0 h-[300px] sm:h-[400px]"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
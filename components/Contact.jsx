"use client";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-blue-900">
            CONTACT US
          </h2>

          <div className="w-24 h-1 bg-yellow-500 mx-auto mt-3 rounded-full"></div>

          <p className="mt-4 text-gray-600">
            Get in touch with Apna CSC Kendra & Tour & Travel
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}

          <div className="bg-white rounded-2xl shadow-xl p-8">

            <h3 className="text-2xl font-bold text-blue-900 mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="bg-blue-900 text-white p-4 rounded-full">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p>+91 9241741961</p>
                  <p>+91 9963291796</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-green-600 text-white p-4 rounded-full">
                  <FaWhatsapp />
                </div>

                <div>
                  <h4 className="font-semibold">WhatsApp</h4>
                  <p>+91 9241741961</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-red-600 text-white p-4 rounded-full">
                  <FaEnvelope />
                </div>

                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p>apnacsc1989@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-yellow-500 text-white p-4 rounded-full">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p>
                    Apna CSC Kendra,<br />
                    Shop no-19 opposite of SBI bank kuraich Mahavir Asthan,<br />
                    Sasaram, Rohtas,<br />
                    Bihar - 821115
                  </p>
                </div>
              </div>

            </div>

            {/* Buttons */}

            <div className="flex gap-4 mt-10">

              <a
                href="tel:+919241741961"
                className="flex-1 bg-blue-900 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Call Now
              </a>

              <a
                href="https://wa.me/919241741961"
                target="_blank"
                className="flex-1 bg-green-600 text-white text-center py-3 rounded-lg hover:bg-green-700 transition"
              >
                WhatsApp
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-white rounded-2xl shadow-xl p-8">

            <h3 className="text-2xl font-bold text-blue-900 mb-6">
              Send Message
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />

              <input
                type="tel"
                placeholder="Mobile Number"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
              />

              <textarea
                rows={5}
                placeholder="Write your message..."
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
              ></textarea>

              <button
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 rounded-lg"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

        {/* Google Map */}

        <div className="mt-16">

         <iframe
  title="Apna CSC Kendra Location"
  src="https://www.google.com/maps?q=Apna+CSC+Kendra+Shop+No+19+Opposite+SBI+Bank+Mahavir+Asthan+Mohaddiganj+Sasaram+Bihar+821115&output=embed"
  width="100%"
  height="400"
  loading="lazy"
  allowFullScreen
  referrerPolicy="no-referrer-when-downgrade"
  className="rounded-2xl shadow-xl border-0"
></iframe>

        </div>

      </div>
    </section>
  );
}
import Header from "@/components/Header";
import Footer from "@/components/Footer"

export default function ContactPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 py-10 sm:py-16 md:py-20 px-4 sm:px-6">

        <div className="max-w-6xl mx-auto">

          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl sm:rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] p-5 sm:p-8 md:p-10 hover:scale-[1.01] transition-all duration-500">

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-white drop-shadow-[0_0_20px_#38bdf8] mb-8 sm:mb-12">
              📞 Contact Us
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">

              {/* Contact Details */}

              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_15px_40px_rgba(0,0,0,0.45)] text-white">

                <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">
                  APNA CSC KENDRA
                </h2>

                <div className="space-y-4 sm:space-y-6 text-base sm:text-lg">

                  <div className="bg-white/10 rounded-xl p-3.5 sm:p-4">
                    <p className="font-bold text-yellow-300 mb-1 sm:mb-2">
                      📍 Address
                    </p>
                    <p className="leading-relaxed text-sm sm:text-base">
                      Shop No-19, Opposite SBI Bank,
                      <br />
                      Near Mahavir Temple,
                      <br />
                      Kuraich, Sasaram - 821115
                    </p>
                  </div>

                  <div className="bg-white/10 rounded-xl p-3.5 sm:p-4">
                    <p className="font-bold text-yellow-300 mb-1 sm:mb-2">
                      📞 Mobile
                    </p>

                    <p className="text-sm sm:text-base">+91 9241741961</p>
                    <p className="text-sm sm:text-base">+91 9963291796</p>
                  </div>

                  <div className="bg-white/10 rounded-xl p-3.5 sm:p-4">
                    <p className="font-bold text-yellow-300 mb-1 sm:mb-2">
                      ✉ Email
                    </p>

                    <p className="text-sm sm:text-base break-all">apnacsckendra@gmail.com</p>
                  </div>

                  <div className="bg-white/10 rounded-xl p-3.5 sm:p-4">
                    <p className="font-bold text-yellow-300 mb-1 sm:mb-2">
                      🕒 Working Hours
                    </p>

                    <p className="text-sm sm:text-base">Monday - Saturday</p>
                    <p className="text-sm sm:text-base">08:00 AM - 08:00 PM</p>

                    <br />

                    <p className="text-sm sm:text-base">Sunday</p>
                    <p className="text-sm sm:text-base">04:30 PM - 08:00 PM</p>
                  </div>

                </div>

              </div>

              {/* Right Side */}

              <div className="flex items-center justify-center">

                <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(255,165,0,0.5)] text-center w-full">

                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4 sm:mb-6">
                    We're Here to Help
                  </h2>

                  <p className="text-white text-base sm:text-lg mb-6 sm:mb-8">
                    Visit our CSC Centre for all Government &
                    Digital Services.
                  </p>

                  <a
                    href="tel:+919241741961"
                    className="inline-block bg-white text-blue-900 font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-xl hover:scale-110 transition duration-300 text-sm sm:text-base"
                  >
                    📞 Call Now
                  </a>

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
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Header() {
  return (
    <header className="bg-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col lg:flex-row items-center justify-between">

        {/* Left Side */}
        <div className="flex items-center gap-4">

          <img
            src="/images/logos.jpeg"
            alt="Logo"
            className="w-20 h-20 rounded-full border-4 border-yellow-400"
          />

          <div>
            <h1 className="text-3xl font-bold text-yellow-400">
              APNA CSC KENDRA
            </h1>

            <p className="text-sm text-gray-200">
              Tour & Travel | Online Services
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="grid md:grid-cols-3 gap-6 mt-5 lg:mt-0">

          <div className="flex items-center gap-3">
            <FaPhoneAlt className="text-yellow-400 text-xl" />
            <div>
              <p className="font-semibold">Call Us</p>
              <p>+91 9241741961</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <FaEnvelope className="text-yellow-400 text-xl" />
            <div>
              <p className="font-semibold">Email</p>
              <p>apnacsc1989@gmail    .com</p>
            </div>
          </div>

          {/* <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-yellow-400 text-xl" />
            <div>
              <p className="font-semibold">Address</p>
              <p>Sasaram, Bihar</p>
            </div>
          </div> */}

        </div>

      </div>
    </header>
  );
}
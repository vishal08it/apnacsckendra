import Header from "@/components/Header";
import Image from "next/image";
import Footer from "@/components/Footer"

const galleryImages = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/shop.jpg",
  "/images/3.png",
  "/images/4.png",
// "/images/image6.jpg",
];

export default function GalleryPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 py-10 sm:py-16 md:py-20 px-4 sm:px-6">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-10 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white drop-shadow-[0_0_25px_#38bdf8]">
              📸 Gallery
            </h1>

            <div className="w-32 sm:w-40 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mx-auto mt-3 sm:mt-5 rounded-full"></div>

            <p className="text-gray-300 mt-4 sm:mt-6 text-base sm:text-lg">
              APNA CSC KENDRA
            </p>
          </div>

          {/* Gallery Grid: 1 col on mobile, 2 on sm, 3 on md, 4 on lg */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_15px_40px_rgba(0,0,0,0.5)] hover:scale-105 hover:-translate-y-3 transition-all duration-500"
              >
                <Image
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  width={500}
                  height={400}
                  className="w-full h-56 sm:h-64 md:h-72 object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end justify-center pb-4 sm:pb-6">
                  <span className="text-white text-base sm:text-lg md:text-xl font-bold">
                    APNA CSC KENDRA
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
      <Footer />
    </>
  );
}
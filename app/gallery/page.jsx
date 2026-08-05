import Header from "@/components/Header";
import Image from "next/image";

const galleryImages = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/shop.jpg",
  "/images/3.png",
  "/images/4.png",
//   "/images/image6.jpg",
];

export default function GalleryPage() {
  return (
    <>
      <Header />

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 py-20 px-5">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}

          <div className="text-center mb-16">

            <h1 className="text-5xl font-extrabold text-white drop-shadow-[0_0_25px_#38bdf8]">
              📸 Gallery
            </h1>

            <div className="w-40 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mx-auto mt-5 rounded-full"></div>

            <p className="text-gray-300 mt-6 text-lg">
              APNA CSC KENDRA
            </p>

          </div>

          {/* Gallery */}

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_15px_40px_rgba(0,0,0,0.5)] hover:scale-105 hover:-translate-y-3 transition-all duration-500"
              >
                <Image
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  width={500}
                  height={400}
                  className="w-full h-72 object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end justify-center pb-6">

                  <span className="text-white text-xl font-bold">
                    APNA CSC KENDRA
                  </span>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </>
  );
}
"use client";

import Image from "next/image";

const galleryImages = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold text-blue-900">
            GALLERY
          </h2>

          <div className="w-24 h-1 bg-yellow-500 mx-auto mt-3 rounded-full"></div>

          <p className="text-gray-600 mt-4">
            Some memorable moments from our Tour & Travel and CSC Services.
          </p>

        </div>

        {/* Gallery Grid */}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                width={500}
                height={350}
                className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">

                <h3 className="text-white text-xl font-bold">
                  Apna CSC Kendra
                </h3>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
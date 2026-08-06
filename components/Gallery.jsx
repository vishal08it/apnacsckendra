"use client";

import Image from "next/image";

const galleryImages = [
  {
    image: "/images/gallery1.jpg",
    title: "Karamchand Bandh",
  },
  {
    image: "/images/gallery2.jpg",
    title: "Varanasi Ghat",
  },
  {
    image: "/images/gallery3.jpg",
    title: "Sher Shah Suri Tomb",
  },
  {
    image: "/images/gallery4.jpg",
    title: "Tutla Bhawani Waterfall",
  },
  {
    image: "/images/gallery5.jpg",
    title: "Rajgir",
  },
  {
    image: "/images/gallery6.jpg",
    title: "Marine Drive Patna",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-900">
            GALLERY
          </h2>

          <div className="w-20 sm:w-24 h-1 bg-yellow-500 mx-auto mt-2 sm:mt-3 rounded-full"></div>

          <p className="text-gray-600 text-sm sm:text-base mt-3 sm:mt-4">
            Explore beautiful tourist destinations with our Tour & Travel
            services.
          </p>
        </div>

        {/* Gallery Grid: 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {galleryImages.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg aspect-[4/3]"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={500}
                height={350}
                className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center p-4">
                <div className="text-center">
                  <h3 className="text-white text-xl sm:text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="text-gray-200 mt-1 sm:mt-2 text-xs sm:text-sm">
                    Book your trip with Apna Tour & Travel
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
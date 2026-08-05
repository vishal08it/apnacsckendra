"use client";

import Link from "next/link";

export default function Navbar() {
  const menus = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Services", link: "/services" },
  { name: "Tour & Travel", link: "/tour-travel" },
  { name: "Gallery", link: "/gallery" },
  { name: "Contact", link: "/contact" },
];

  return (
    <nav className="indian-flag-bg shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">

        {/* Menu */}
        <div className="flex items-center gap-5">

          {menus.map((menu) => (
            <Link
              key={menu.name}
              href={menu.link}
              className="
                relative
                text-black
                font-extrabold
                text-lg
                px-4
                py-2
                rounded-lg
                transition-all
                duration-300
                hover:bg-gradient-to-r
                hover:from-sky-400
                hover:to-cyan-500
                hover:text-white
                hover:scale-110
                hover:-translate-y-1
                hover:shadow-[0_8px_20px_rgba(14,165,233,0.6)]
              "
            >
              {menu.name}
            </Link>
          ))}

        </div>

        {/* Book Now Button */}
        <a
          href="tel:+919241741961"
          className="
            bg-blue-900
            hover:bg-green-600
            text-white
            px-5
            py-2
            rounded-lg
            font-bold
            text-sm
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-xl
          "
        >
          Book Now
        </a>

      </div>

    </nav>
  );
}
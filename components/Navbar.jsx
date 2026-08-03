import Link from "next/link";

export default function Navbar() {
  const menus = [
    { name: "Home", link: "#" },
    { name: "About", link: "#" },
    { name: "Services", link: "#" },
    { name: "Tour & Travel", link: "#" },
    { name: "Gallery", link: "#" },
    { name: "Contact", link: "#" },
  ];

  return (
    <nav className="bg-yellow-400 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-6 py-3">
        <ul className="flex flex-wrap gap-6 text-blue-900 font-semibold">
          {menus.map((menu) => (
            <li key={menu.name}>
              <Link
                href={menu.link}
                className="hover:text-red-600 transition"
              >
                {menu.name}
              </Link>
            </li>
          ))}
        </ul>

        <button className="bg-blue-900 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Book Now
        </button>
      </div>
    </nav>
  );
}
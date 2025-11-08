"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Academics", href: "/academics" },
    { name: "News & Events", href: "/news-events" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="border-b-4 border-gray-900 shadow-brutal sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="font-bold text-2xl text-blue-600">Whitestone</Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <Link key={link.name} href={link.href} className="hover:text-blue-600 transition">
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-blue-600 text-white px-4 py-2 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition"
          >
            Enroll Now
          </Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-blue-400 border-t-4 border-gray-900">
          {links.map(link => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3 border-b border-gray-900/20 hover:bg-blue-600 hover:text-white transition"
            >
              {link.name}
            </Link>
          ))}
          <div className="p-4">
            <Link
              href="/contact"
              className="block text-center bg-blue-600 text-white py-2 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

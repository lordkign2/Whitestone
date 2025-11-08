import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">Whitestone Schools</h3>
          <p className="text-sm text-gray-300 mb-4">
            Nurturing young minds with excellence, creativity, and care since 2005.
          </p>
          <div className="flex gap-4">
            <Facebook className="w-5 h-5 hover:text-yellow-400 cursor-pointer transition" />
            <Instagram className="w-5 h-5 hover:text-yellow-400 cursor-pointer transition" />
            <Twitter className="w-5 h-5 hover:text-yellow-400 cursor-pointer transition" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-yellow-400 text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="text-gray-300 hover:text-yellow-400 transition">Home</Link></li>
            <li><Link href="/about" className="text-gray-300 hover:text-yellow-400 transition">About Us</Link></li>
            <li><Link href="/academics" className="text-gray-300 hover:text-yellow-400 transition">Academics</Link></li>
            <li><Link href="/news-events" className="text-gray-300 hover:text-yellow-400 transition">News & Events</Link></li>
            <li><Link href="/contact" className="text-gray-300 hover:text-yellow-400 transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-yellow-400 text-lg mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start">
              <MapPin className="w-5 h-5 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">A075 angwajarawa, faringada jos, plateau state Nigeria.</span>
            </li>
            <li className="flex items-center">
              <Phone className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0" />
              <span className="text-gray-300">+234 816 6074 852</span>
            </li>
            <li className="flex items-center">
              <Mail className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0" />
              <span className="text-gray-300">whitestone@gmail.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-yellow-400 text-lg mb-4">Location</h4>
          <div className="bg-gray-800 rounded-lg h-40 flex items-center justify-center">
            <p className="text-gray-400 text-center p-2">Interactive Map<br /><span className="text-xs">(Coming Soon)</span></p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Whitestone Schools. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative bg-blue-50 py-16 md:py-24 border-b-4 border-gray-900 overflow-hidden">
      {/* Accent Shape */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-yellow-400/30 rounded-br-3xl shadow-brutal" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-10">
        {/* Left Text */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
            Welcome to{" "}
            <span className="text-blue-600">Whitestone Schools</span>
          </h1>
          <p className="text-lg text-gray-700 mb-8">
            A nurturing learning community focused on creativity, character,
            and curiosity. We inspire young minds to explore, dream, and
            achieve their full potential.
          </p>
          <Link
            href="/contact"
            className="bg-blue-600 text-white px-6 py-3 rounded-md shadow-brutal hover:bg-yellow-400 hover:text-gray-900 transition"
          >
            Schedule a Visit
          </Link>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/images/hero-kids.png"
            alt="Happy students"
            width={500}
            height={400}
            className="rounded-xl border-4 border-gray-900 shadow-brutal"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

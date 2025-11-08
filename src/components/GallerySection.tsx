import SectionTitle from "./SectionTitle";
import Image from "next/image";

const galleries = [
  { title: "Classrooms", img: "/images/classroom.jpg" },
  { title: "Library", img: "/images/library.jpg" },
  { title: "Science Lab", img: "/images/science-lab.jpg" },
  { title: "Computer Lab", img: "/images/computer-lab.jpg" },
  { title: "Playground", img: "/images/playground.jpg" },
];

const GallerySection = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="Our Campus"
          title="Explore Our Facilities and Learning Spaces"
        />
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {galleries.map((g) => (
            <div
              key={g.title}
              className="border-4 border-gray-900 rounded-xl overflow-hidden shadow-brutal hover:scale-[1.02] transition"
            >
              <Image
                src={g.img}
                alt={g.title}
                width={400}
                height={300}
                className="object-cover w-full h-48"
              />
              <div className="p-4 bg-blue-50 text-center">
                <h3 className="font-semibold text-lg text-gray-900">{g.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;

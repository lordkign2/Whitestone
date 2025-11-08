import SectionTitle from "./SectionTitle";
import Image from "next/image";

const subjects = [
  { title: "Language Arts", img: "/images/lang.jpg" },
  { title: "Mathematics", img: "/images/math.jpg" },
  { title: "Science", img: "/images/science.jpg" },
  { title: "Social Studies", img: "/images/social.jpg" },
  { title: "Art & Crafts", img: "/images/art.jpg" },
  { title: "Physical Education", img: "/images/pe.jpg" },
];

const LearningSection = () => {
  return (
    <section className="bg-blue-50 py-20 border-b-4 border-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="What Students Learn"
          title="Building strong foundations across core subjects."
        />
        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {subjects.map((sub) => (
            <div
              key={sub.title}
              className="border-4 border-gray-900 rounded-xl overflow-hidden shadow-brutal hover:-translate-y-1 transition"
            >
              <Image
                src={sub.img}
                alt={sub.title}
                width={400}
                height={300}
                className="object-cover w-full h-48"
              />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-lg">{sub.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningSection;

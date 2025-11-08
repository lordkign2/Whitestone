import SectionTitle from "./SectionTitle";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: "🎨",
    title: "Creative Learning",
    text: "Students learn through interactive and imaginative methods that make every concept exciting.",
  },
  {
    icon: "🔬",
    title: "STEM Education",
    text: "Hands-on projects help students develop curiosity and innovation from a young age.",
  },
  {
    icon: "🌍",
    title: "Language & Culture",
    text: "We encourage multilingual learning and cultural appreciation through play and collaboration.",
  },
  {
    icon: "🏃‍♂️",
    title: "Physical Development",
    text: "Outdoor education and sports programs promote teamwork, leadership, and fitness.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="bg-white py-20 border-b-4 border-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle
          subtitle="Our Special Features"
          title="A holistic education designed for the curious mind."
        />

        <div className="mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

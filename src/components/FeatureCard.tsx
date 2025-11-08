type Props = {
  icon: string;
  title: string;
  text: string;
};

const FeatureCard = ({ icon, title, text }: Props) => {
  return (
    <div className="bg-blue-50 border-4 border-gray-900 p-6 rounded-xl shadow-brutal hover:-translate-y-1 hover:shadow-xl transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-semibold text-lg mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-700 text-sm">{text}</p>
    </div>
  );
};

export default FeatureCard;

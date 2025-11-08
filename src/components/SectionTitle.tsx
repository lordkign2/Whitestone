type Props = {
  subtitle: string;
  title: string;
};

const SectionTitle = ({ subtitle, title }: Props) => (
  <div className="text-center">
    <span className="text-yellow-400 font-semibold uppercase text-sm tracking-wide">
      {subtitle}
    </span>
    <h2 className="text-2xl md:text-3xl font-bold mt-2 text-gray-900">{title}</h2>
  </div>
);

export default SectionTitle;

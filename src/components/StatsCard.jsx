const StatsCard = ({ title, value, subtitle }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl p-6 shadow-lg hover:scale-105 duration-300">

      <p className="uppercase text-xs tracking-widest text-indigo-300">
        {title}
      </p>

      <h2 className="text-4xl font-bold text-white mt-3">
        {value}
      </h2>

      <p className="text-gray-400 mt-2">
        {subtitle}
      </p>

    </div>
  );
};

export default StatsCard;
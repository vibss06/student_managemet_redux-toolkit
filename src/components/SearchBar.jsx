const SearchBar = () => {
  return (
    <div className="mb-8">

      <input
        type="text"
        placeholder="🔍 Search Student..."
        className="w-full rounded-xl border border-white/10 bg-white/10 backdrop-blur-xl px-5 py-4 text-white placeholder:text-gray-400 outline-none focus:border-indigo-500"
      />

    </div>
  );
};

export default SearchBar;
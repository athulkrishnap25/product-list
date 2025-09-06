export default function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex overflow-x-auto space-x-3 py-2 mb-6">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className={`
            flex-shrink-0 px-4 py-2 rounded-full font-medium transition 
            ${
              selectedCategory === cat
                ? "bg-black text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-800 hover:text-white"
            }
          `}
        >
          {cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
      ))}
    </div>
  );
}

// FilterBar.jsx
const FilterBar = ({ categories, selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition ${
            selected === cat ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-blue-100"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;

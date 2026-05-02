export default function CategoryFilter({ filter, setFilter }) {
  const categories = ["All", "Creative", "Well-being", "Social"];

  return (
    <div className="filters">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setFilter(cat)}
          className={filter === cat ? "active" : ""}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
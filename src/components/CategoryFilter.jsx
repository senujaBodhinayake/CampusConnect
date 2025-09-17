// src/components/CategoryFilter.jsx

const categories = ['Phones', 'Laptops', 'Wallets', 'Bags', 'Keys', 'ID Cards'];

function CategoryFilter({ selected, onChange }) {
  return (
    <div className="mb-4">
      <label className="block mb-2 font-semibold text-sm">Filter by Category</label>
      <select
        className="select select-bordered w-full"
        value={selected}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;

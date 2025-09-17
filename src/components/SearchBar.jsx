function SearchBar({ value, onChange }) {
    return (
        <input
            type="text"
            placeholder="Search items..."
            className="w-full mb-4 px-4 py-2 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-blue-50 text-blue-900 placeholder-blue-400 transition"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
                boxShadow: '0 2px 8px 0 rgba(30, 64, 175, 0.08)',
            }}
        />
    );
}

export default SearchBar;

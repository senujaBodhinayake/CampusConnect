import { useEffect, useState } from 'react';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import itemService from '../services/itemService';

function Lost() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const fetchItems = async () => {
      const data = await itemService.getLostItems();
      setItems(data);
    };
    fetchItems();
  }, []);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category ? item.category === category : true)
  );

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-400">
      <div className="max-w-6xl mx-auto rounded-xl shadow-2xl bg-white/80 backdrop-blur-md border border-blue-200">
        <h1 className="text-4xl font-extrabold text-blue-800 mb-8 text-center drop-shadow-lg tracking-tight pt-8">
          Lost Items
        </h1>
        <div className="flex flex-col md:flex-row gap-6 mb-8 items-center justify-between px-6">
          <SearchBar
            value={search}
            onChange={setSearch}
            className="w-full md:w-1/2 bg-blue-50 border border-blue-300 focus:ring-2 focus:ring-blue-400 rounded-lg shadow-sm"
          />
          <CategoryFilter
            selected={category}
            onChange={setCategory}
            className="w-full md:w-1/3 bg-blue-50 border border-blue-300 focus:ring-2 focus:ring-blue-400 rounded-lg shadow-sm"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 pb-10">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <div
                key={item._id}
                className="bg-gradient-to-br from-blue-50 to-blue-200 rounded-xl shadow-lg border border-blue-100 hover:shadow-2xl transition-shadow duration-200"
              >
                <ItemCard item={item} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-blue-500 py-16 text-lg font-semibold bg-blue-50 rounded-xl shadow-inner">
              No lost items found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Lost;

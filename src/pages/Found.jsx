import { useEffect, useState } from 'react';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import itemService from '../services/itemService';

function Found() {
    const [items, setItems] = useState([]);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');

    useEffect(() => {
        const fetchItems = async () => {
            const data = await itemService.getFoundItems();
            setItems(data);
        };
        fetchItems();
    }, []);

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) &&
        (category ? item.category === category : true)
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 p-0">
            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="bg-white/80 rounded-2xl shadow-xl p-8 border border-blue-100">
                    <h1 className="text-4xl md:text-5xl font-black mb-8 text-blue-900 tracking-tight text-center drop-shadow-sm">
                        Found Items
                    </h1>
                    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">
                        <div className="flex-1">
                            <SearchBar value={search} onChange={setSearch} />
                        </div>
                        <div>
                            <CategoryFilter selected={category} onChange={setCategory} />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredItems.length > 0 ? (
                            filteredItems.map(item => (
                                <div
                                    key={item._id}
                                    className="bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-blue-200"
                                >
                                    <ItemCard item={item} />
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center text-xl text-blue-600 py-16 font-semibold bg-blue-100/60 rounded-xl border border-blue-200">
                                No items found.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Found;

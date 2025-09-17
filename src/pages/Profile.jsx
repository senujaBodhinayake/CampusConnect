import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import itemService from '../services/itemService';
import ItemCard from '../components/ItemCard';

function Profile() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchItems = async () => {
      const data = await itemService.getUserItems();
      setItems(data);
    };
    fetchItems();
  }, []);

  const lostItems = items.filter(item => item.type === 'lost');
  const foundItems = items.filter(item => item.type === 'found');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 p-8">
      <div className="max-w-6xl mx-auto bg-white/80 rounded-xl shadow-lg p-8">
        <div className="flex items-center mb-6 border-b-2 border-blue-200 pb-2">
          <button
            className="mr-4 px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow transition"
            onClick={() => navigate('/add-item')}
          >
            Add New Item
          </button>
          <h1 className="text-3xl font-extrabold text-blue-800">
            Your Profile
          </h1>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-blue-700 mb-3">Lost Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lostItems.map(item => (
              <div className="bg-blue-50 rounded-lg shadow p-4 hover:shadow-lg transition" key={item._id}>
                <ItemCard item={item} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-blue-700 mb-3">Found Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {foundItems.map(item => (
              <div className="bg-blue-50 rounded-lg shadow p-4 hover:shadow-lg transition" key={item._id}>
                <ItemCard item={item} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Profile;

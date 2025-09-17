import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

function AddItem() {
  const [form, setForm] = useState({
    name: '', photoURL: '', category: '', brand: '',
    description: '', date: '', time: '', type: 'lost'
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await API.post('/items', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Item added successfully!');
      navigate('/profile');
    } catch (err) {
      alert('Failed to add item.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-14 rounded-2xl shadow-2xl bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300">
      <h2 className="text-4xl font-extrabold mb-10 text-blue-900 text-center tracking-tight">
        Add Lost/Found Item
      </h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        <input
          name="name"
          placeholder="Item Name"
          className="input input-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
          onChange={handleChange}
          required
        />
        <input
          name="photoURL"
          placeholder="Image URL"
          className="input input-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
          onChange={handleChange}
        />
        <select
          name="category"
          className="select select-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Phones">Phones</option>
          <option value="Laptops">Laptops</option>
          <option value="Wallets">Wallets</option>
          <option value="Bags">Bags</option>
        </select>
        <input
          name="brand"
          placeholder="Brand Name"
          className="input input-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
          onChange={handleChange}
        />
        <textarea
          name="description"
          placeholder="Description"
          className="textarea textarea-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
          onChange={handleChange}
        />
        <div className="flex gap-8">
          <input
            name="date"
            type="date"
            className="input input-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
            onChange={handleChange}
            required
          />
          <input
            name="time"
            type="time"
            className="input input-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
            onChange={handleChange}
            required
          />
        </div>
        <select
          name="type"
          className="select select-bordered w-full border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 bg-white text-blue-900 text-lg py-4 px-5"
          onChange={handleChange}
          required
        >
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
        <button
          type="submit"
          className="btn w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold border-none shadow-md transition text-lg py-4"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddItem;

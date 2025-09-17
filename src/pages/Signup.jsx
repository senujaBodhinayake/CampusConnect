import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

function Signup() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const res = await API.post('/auth/signup', {
                name: form.name,
                email: form.email,
                password: form.password
            });
            localStorage.setItem('token', res.data.token);
            navigate('/lost');
        } catch (err) {
            alert('Signup failed. Try again.');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
            <form
                onSubmit={handleSignup}
                className="card w-full max-w-md bg-white shadow-2xl rounded-xl p-8 border border-gray-100"
            >
                <h2 className="text-2xl font-extrabold mb-6 text-center text-indigo-700">Sign Up</h2>
                <div className="mb-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        className="input input-bordered w-full py-3 px-4 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        className="input input-bordered w-full py-3 px-4 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="input input-bordered w-full py-3 px-4 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-6">
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        className="input input-bordered w-full py-3 px-4 rounded-lg border border-gray-300 focus:border-indigo-500 focus:outline-none"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="btn btn-primary w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
                >
                    Sign Up
                </button>
            </form>
        </div>
    );
}

export default Signup;

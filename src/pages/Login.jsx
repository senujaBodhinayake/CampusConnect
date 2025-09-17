import { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/lost');
    } catch (err) {
      alert('Login failed. Check credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 space-y-6 border border-blue-100"
      >
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-blue-900 mb-2">CampusConnect Login</h2>
          <p className="text-sm text-blue-600">Sign in to your account</p>
        </div>
        <div>
          <label className="block text-blue-800 font-semibold mb-1" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="input input-bordered w-full px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <div>
          <label className="block text-blue-800 font-semibold mb-1" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className="input input-bordered w-full px-4 py-2 rounded-lg border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary w-full py-2 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition"
        >
          Login
        </button>
        <div className="text-center mt-4">
          <span className="text-sm text-blue-700">
            Don't have an account?{' '}
            <a
              href="/signup"
              className="text-blue-600 hover:underline font-semibold"
            >
              Sign Up
            </a>
          </span>
        </div>
      </form>
    </div>
  );
}

export default Login;

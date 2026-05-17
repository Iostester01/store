import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthAlert from '../components/AuthAlert';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialState = {
  name: '',
  email: '',
  password: '',
  role: 'Staff'
};

function RegisterPage() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ type: 'info', message: '', details: [] });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: 'info', message: '', details: [] });

    if (!form.name || !form.email || !form.password) {
      return setStatus({
        type: 'error',
        message: 'All fields are required.'
      });
    }

    try {
      setLoading(true);
      const response = await authAPI.register(form);
      login({ token: response.token, user: response.user });
      setStatus({
        type: 'success',
        message: response.message,
        details: []
      });
      setTimeout(() => navigate('/products'), 500);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Registration failed',
        details: error.details || []
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 shadow-2xl">
      <h1 className="text-3xl font-bold text-white mb-2 text-center">Create account</h1>
      <p className="text-slate-300 text-center mb-6">Register Admin or Staff to access the dashboard.</p>

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            placeholder="Alex Doe"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-200 mb-2" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
              placeholder="Minimum 6 characters"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-200 mb-2" htmlFor="role">
              Role
            </label>
            <select
              id="role"
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            >
              <option value="Staff">Staff</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-600 px-4 py-3 font-semibold text-white transition-colors"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-300">
        Already registered?{' '}
        <Link to="/login" className="text-emerald-300 hover:text-emerald-200 font-semibold">
          Login
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;



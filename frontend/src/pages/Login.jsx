import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthAlert from '../components/AuthAlert';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialState = {
  email: '',
  password: ''
};

function LoginPage() {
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

    if (!form.email || !form.password) {
      return setStatus({
        type: 'error',
        message: 'Please provide both email and password.'
      });
    }

    try {
      setLoading(true);
      const response = await authAPI.login(form);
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
        message: error.message || 'Login failed',
        details: error.details || []
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 shadow-2xl">
      <h1 className="text-3xl font-bold text-white mb-2 text-center">Welcome back</h1>
      <p className="text-slate-300 text-center mb-6">Sign in to manage the Departmental Store.</p>

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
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
            className="w-full rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            placeholder="you@example.com"
            required
          />
        </div>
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
            className="w-full rounded-xl bg-slate-900/70 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            placeholder="*******"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-slate-600 px-4 py-3 font-semibold text-white transition-colors"
        >
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-300">
        Need an account?{' '}
        <Link to="/register" className="text-sky-300 hover:text-sky-200 font-semibold">
          Register
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;



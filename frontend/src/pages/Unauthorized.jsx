import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function UnauthorizedPage() {
  const { user } = useAuth();
  const location = useLocation();

  const role = user?.role ? user.role : 'Guest';

  return (
    <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-8 text-center shadow-2xl">
      <p className="text-sm uppercase tracking-[0.4em] text-amber-300">Access denied</p>
      <h1 className="mt-3 text-3xl font-bold text-white">You do not have permission</h1>
      <p className="mt-2 text-slate-300">
        The requested area requires elevated privileges. You are currently signed in as{' '}
        <span className="font-semibold text-white">{role}</span>.
      </p>
      {location.state?.requiredRoles && (
        <p className="mt-1 text-slate-400 text-sm">
          Required role{location.state.requiredRoles.length > 1 ? 's' : ''}:{' '}
          {location.state.requiredRoles.join(', ')}
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/products"
          className="rounded-xl bg-sky-500 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-400"
        >
          Back to dashboard
        </Link>
        <Link
          to="/login"
          className="rounded-xl border border-white/10 px-5 py-2 text-sm text-slate-200 hover:border-slate-200/60"
        >
          Switch account
        </Link>
      </div>
    </div>
  );
}

export default UnauthorizedPage;

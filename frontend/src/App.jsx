import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import ProductsPage from './pages/Products';
import ProductFormPage from './pages/ProductForm';
import InventoryPage from './pages/Inventory';
import CartPage from './pages/Cart';
import CheckoutPage from './pages/Checkout';
import SuppliersPage from './pages/Suppliers';
import ReportsDashboard from './pages/ReportsDashboard';
import UnauthorizedPage from './pages/Unauthorized';
import LandingPage from './pages/Landing';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const NAV_LINKS = [
  { to: '/products', label: 'Products', roles: ['Admin', 'Staff'] },
  { to: '/inventory', label: 'Inventory', roles: ['Admin', 'Staff'] },
  { to: '/cart', label: 'Cart', roles: ['Admin', 'Staff'] },
  { to: '/reports', label: 'Reports', roles: ['Admin', 'Staff'] },
  { to: '/suppliers', label: 'Suppliers', roles: ['Admin'] }
];

const routeTitles = [
  { match: (path) => path === '/', title: 'Departmental Store Management System' },
  { match: (path) => path.startsWith('/inventory'), title: 'Inventory Management' },
  { match: (path) => path.startsWith('/checkout') || path.startsWith('/cart'), title: 'Point of Sale' },
  { match: (path) => path.startsWith('/reports'), title: 'Reports & Analytics' },
  { match: (path) => path.startsWith('/suppliers'), title: 'Supplier Management' },
  { match: (path) => path.startsWith('/products'), title: 'Product Management' },
  { match: (path) => path === '/register', title: 'Register Account' },
  { match: () => true, title: 'Authentication' }
];

const Header = () => {
  const { user, logout, token } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const getTitle = () => {
    const entry = routeTitles.find((candidate) => candidate.match(location.pathname));
    return entry?.title || 'Authentication';
  };

  if (location.pathname === '/') return null;

  const visibleLinks = NAV_LINKS.filter((link) => {
    if (!token) return false;
    if (!link.roles || link.roles.length === 0) return true;
    return link.roles.includes(user?.role);
  });

  return (
    <header className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl p-6 shadow-2xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-slate-300">Departmental Store</p>
          <h1 className="text-3xl font-bold">{getTitle()}</h1>
          <p className="text-slate-300 mt-1">
            {location.pathname.startsWith('/inventory') || location.pathname.startsWith('/products')
              ? 'Manage inventory with role-based security.'
              : 'Secure access for Admin & Staff roles.'}
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-3 text-sm font-semibold">
          {!token && (
            <>
              <Link
                to="/login"
                className="rounded-xl border border-white/10 px-4 py-2 hover:border-sky-400 hover:text-sky-200 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-xl border border-white/10 px-4 py-2 hover:border-emerald-400 hover:text-emerald-200 transition-colors"
              >
                Register
              </Link>
            </>
          )}
          {token && (
            <>
              {visibleLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-xl border border-white/10 px-4 py-2 hover:border-sky-400 hover:text-sky-200 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="rounded-xl border border-white/10 px-4 py-2 text-rose-200 hover:border-rose-400 hover:text-rose-200 transition-colors"
              >
                Logout {user ? `(${user.role})` : ''}
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
          <div className="max-w-5xl mx-auto px-4 py-10">
            <Header />
            <main className="mt-10">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route
                  path="/products"
                  element={
                    <ProtectedRoute roles={['Admin', 'Staff']}>
                      <ProductsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/inventory"
                  element={
                    <ProtectedRoute roles={['Admin', 'Staff']}>
                      <InventoryPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/reports"
                  element={
                    <ProtectedRoute roles={['Admin', 'Staff']}>
                      <ReportsDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/suppliers"
                  element={
                    <ProtectedRoute roles={['Admin']}>
                      <SuppliersPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute roles={['Admin', 'Staff']}>
                      <CartPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute roles={['Admin', 'Staff']}>
                      <CheckoutPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/products/new"
                  element={
                    <ProtectedRoute roles={['Admin']}>
                      <ProductFormPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/products/:id/edit"
                  element={
                    <ProtectedRoute roles={['Admin']}>
                      <ProductFormPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/unauthorized"
                  element={
                    <ProtectedRoute>
                      <UnauthorizedPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />
    </CartProvider>
  );
}

export default App;
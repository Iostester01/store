import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthAlert from '../components/AuthAlert';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

function ProductsPage() {
  const { token, user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: 'info', message: '', details: [] });
  const canManage = user?.role === 'Admin';
  const { addItem } = useCart();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setStatus({ type: 'info', message: '', details: [] });
      const response = await productAPI.getAll(token);
      setProducts(response.products || []);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to load products',
        details: error.details || []
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProducts();
    }
  }, [token]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this product? This action cannot be undone.');
    if (!confirmed) return;

    try {
      setStatus({ type: 'info', message: '', details: [] });
      await productAPI.remove(id, token);
      setStatus({ type: 'success', message: 'Product deleted successfully', details: [] });
      setProducts((prev) => prev.filter((product) => product._id !== id));
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to delete product',
        details: error.details || []
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Inventory</p>
          <h2 className="text-3xl font-bold">Products</h2>
          <p className="text-slate-400">Manage items, pricing, and stock levels.</p>
        </div>
        {canManage && (
          <Link
            to="/products/new"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-400"
          >
            + Add Product
          </Link>
        )}
      </div>

      {!canManage && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          You are signed in as <span className="font-semibold">{user?.role}</span>. Product changes require an Admin account.
        </div>
      )}

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <div className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-200">
            <thead className="bg-white/5 uppercase text-xs tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4">Supplier ID</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading && products.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                    No products found. Start by adding a new product.
                  </td>
                </tr>
              )}
              {products.map((product) => (
                <tr key={product._id} className="border-t border-white/5">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{product.name}</div>
                    <p className="text-xs text-slate-400 line-clamp-2">{product.description}</p>
                  </td>
                  <td className="px-6 py-4">{product.category}</td>
                  <td className="px-6 py-4">${Number(product.price ?? 0).toFixed(2)}</td>
                  <td className="px-6 py-4">{product.stockQuantity}</td>
                  <td className="px-6 py-4 text-xs font-mono">{product.supplier}</td>
                  <td className="px-6 py-4 space-x-2">
                    {canManage && (
                      <>
                        <Link
                          to={`/products/${product._id}/edit`}
                          state={{ product }}
                          className="rounded-lg border border-sky-400/40 px-3 py-1 text-sm text-sky-200 hover:bg-sky-400/10"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(product._id)}
                          className="rounded-lg border border-rose-400/40 px-3 py-1 text-sm text-rose-200 hover:bg-rose-400/10"
                        >
                          Delete
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => addItem(product, 1)}
                      className="rounded-lg border border-emerald-400/40 px-3 py-1 text-sm text-emerald-200 hover:bg-emerald-400/10"
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {loading && (
          <div className="px-6 py-4 text-center text-slate-300 border-t border-white/5">Loading products...</div>
        )}
      </div>
    </div>
  );
}

export default ProductsPage;



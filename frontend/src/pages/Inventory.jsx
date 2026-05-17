import { useEffect, useState } from 'react';
import AuthAlert from '../components/AuthAlert';
import { inventoryAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function InventoryPage() {
  const { token, user } = useAuth();
  const [items, setItems] = useState([]);
  const [lowStockCount, setLowStockCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: 'info', message: '', details: [] });
  const [editingThresholdId, setEditingThresholdId] = useState(null);
  const [thresholdInput, setThresholdInput] = useState('');

  const canAdjust = user && (user.role === 'Admin' || user.role === 'Staff');
  const canEditThreshold = user?.role === 'Admin';

  const loadInventory = async () => {
    try {
      setLoading(true);
      setStatus({ type: 'info', message: '', details: [] });
      const response = await inventoryAPI.getAll(token);
      setItems(response.items || []);
      setLowStockCount(response.lowStockCount || 0);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to load inventory',
        details: error.details || []
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadInventory();
    }
  }, [token]);

  const handleAdjust = async (productId, type, quantity = 1) => {
    if (!canAdjust) return;
    if (!Number.isFinite(quantity) || quantity <= 0) {
      return setStatus({
        type: 'error',
        message: 'Quantity must be a positive number.'
      });
    }

    try {
      setStatus({ type: 'info', message: '', details: [] });
      const response = await inventoryAPI.adjustStock(
        { productId, quantity: Number(quantity), type },
        token
      );

      setItems((prev) =>
        prev.map((item) => (item._id === response.item._id ? response.item : item))
      );
      const newLowCount = (items || []).filter((i) =>
        i._id === response.item._id ? response.item.isLowStock : i.isLowStock
      ).length;
      setLowStockCount(newLowCount);

      setStatus({
        type: 'success',
        message: response.message || 'Stock updated',
        details: []
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to update stock',
        details: error.details || []
      });
    }
  };

  const startEditThreshold = (product) => {
    setEditingThresholdId(product._id);
    setThresholdInput(String(product.lowStockThreshold ?? 0));
  };

  const handleSaveThreshold = async (productId) => {
    if (!canEditThreshold) return;
    const value = Number(thresholdInput);
    if (!Number.isInteger(value) || value < 0) {
      return setStatus({
        type: 'error',
        message: 'Threshold must be a non-negative integer.'
      });
    }

    try {
      setStatus({ type: 'info', message: '', details: [] });
      const response = await inventoryAPI.updateThreshold(
        { productId, lowStockThreshold: value },
        token
      );
      setItems((prev) =>
        prev.map((item) => (item._id === response.item._id ? response.item : item))
      );
      setEditingThresholdId(null);
      setStatus({
        type: 'success',
        message: response.message || 'Threshold updated',
        details: []
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to update threshold',
        details: error.details || []
      });
    }
  };

  const lowStockBanner =
    lowStockCount > 0
      ? `There ${lowStockCount === 1 ? 'is' : 'are'} ${lowStockCount} product${
          lowStockCount === 1 ? '' : 's'
        } below the low-stock threshold.`
      : 'All products are above the low-stock threshold.';

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Inventory</p>
        <h2 className="text-3xl font-bold">Stock Levels</h2>
        <p className="text-slate-400 max-w-2xl">
          Monitor product stock, record sales and restocks, and configure low-stock alerts.
        </p>
      </div>

      <div
        className={`rounded-xl border px-4 py-3 text-sm ${
          lowStockCount > 0
            ? 'border-amber-400/40 bg-amber-400/10 text-amber-100'
            : 'border-emerald-400/40 bg-emerald-400/10 text-emerald-100'
        }`}
      >
        {lowStockBanner}
      </div>

      {!canAdjust && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          You are signed in as <span className="font-semibold">{user?.role}</span>. Updating stock
          requires Staff or Admin access.
        </div>
      )}

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <div className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-200">
            <thead className="bg-white/5 uppercase text-xs tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Current Stock</th>
                <th className="px-6 py-4">Low-Stock Threshold</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {!loading && items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                    No products found. Add products first to manage inventory.
                  </td>
                </tr>
              )}
              {items.map((item) => (
                <tr
                  key={item._id}
                  className={`border-t border-white/5 ${
                    item.isLowStock ? 'bg-rose-500/5' : ''
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{item.name}</div>
                    <p className="text-xs text-slate-400">{item.category}</p>
                  </td>
                  <td className="px-6 py-4">{item.stockQuantity}</td>
                  <td className="px-6 py-4">
                    {canEditThreshold && editingThresholdId === item._id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          value={thresholdInput}
                          onChange={(e) => setThresholdInput(e.target.value)}
                          className="w-20 rounded-lg bg-slate-900/60 border border-white/10 px-2 py-1 text-xs text-white focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-500/40"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveThreshold(item._id)}
                          className="rounded-lg bg-emerald-500 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-400"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingThresholdId(null)}
                          className="rounded-lg border border-white/10 px-3 py-1 text-xs text-slate-200 hover:border-slate-200/60"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span>{item.lowStockThreshold}</span>
                        {canEditThreshold && (
                          <button
                            type="button"
                            onClick={() => startEditThreshold(item)}
                            className="text-xs text-sky-300 hover:text-sky-200"
                          >
                            Edit
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {item.isLowStock ? (
                      <span className="inline-flex items-center rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-200">
                        Low Stock
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                        Healthy
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {canAdjust ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleAdjust(item._id, 'sale', 1)}
                          className="rounded-lg border border-rose-400/40 px-3 py-1 text-xs text-rose-200 hover:bg-rose-400/10"
                        >
                          Sale -1
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdjust(item._id, 'restock', 1)}
                          className="rounded-lg border border-emerald-400/40 px-3 py-1 text-xs text-emerald-200 hover:bg-emerald-400/10"
                        >
                          Restock +1
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">View only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {loading && (
          <div className="px-6 py-4 text-center text-slate-300 border-t border-white/5">
            Loading inventory...
          </div>
        )}
      </div>
    </div>
  );
}

export default InventoryPage;



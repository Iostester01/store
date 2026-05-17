import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthAlert from '../components/AuthAlert';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { salesAPI } from '../services/api';

function CheckoutPage() {
  const { token, user } = useAuth();
  const { items, totals, clearCart } = useCart();
  const [status, setStatus] = useState({ type: 'info', message: '', details: [] });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (items.length === 0) {
      return setStatus({
        type: 'error',
        message: 'Your cart is empty.'
      });
    }

    const payload = {
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      setLoading(true);
      setStatus({ type: 'info', message: '', details: [] });
      const response = await salesAPI.createSale(payload, token);
      clearCart();
      setStatus({
        type: 'success',
        message: response.message || 'Sale processed successfully',
        details: []
      });
      setTimeout(() => navigate('/products'), 1200);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to process sale',
        details: error.details || []
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Point of Sale</p>
        <h2 className="text-3xl font-bold">Checkout</h2>
        <p className="text-slate-400 max-w-2xl">
          Confirm the sale details. Stock will be validated and updated when you complete checkout.
        </p>
      </div>

      <div className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-200">
        Cashier:{' '}
        <span className="font-semibold">
          {user?.name || user?.email || 'Unknown user'} ({user?.role})
        </span>
      </div>

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl shadow-2xl p-8 space-y-6"
      >
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Order Summary</h3>
          <div className="space-y-2 text-sm text-slate-200">
            {items.length === 0 && <p className="text-slate-400">No items in cart.</p>}
            {items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-slate-400">
                    {item.quantity} × ${Number(item.price ?? 0).toFixed(2)}
                  </p>
                </div>
                <div className="font-semibold">
                  ${(Number(item.price ?? 0) * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="text-base">
            <span className="text-slate-300">Total amount:</span>{' '}
            <span className="font-semibold text-white">
              ${Number(totals.subtotal ?? 0).toFixed(2)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/cart"
              className="rounded-xl border border-white/10 px-5 py-2 text-sm text-slate-200 hover:border-slate-200/50"
            >
              Back to Cart
            </Link>
            <button
              type="submit"
              disabled={loading || items.length === 0}
              className="rounded-xl bg-emerald-500 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 disabled:bg-slate-600"
            >
              {loading ? 'Processing...' : 'Confirm Sale'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPage;



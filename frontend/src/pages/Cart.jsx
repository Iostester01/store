import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function CartPage() {
  const { items, updateQuantity, removeItem, totals } = useCart();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Point of Sale</p>
        <h2 className="text-3xl font-bold">Cart</h2>
        <p className="text-slate-400 max-w-2xl">
          Review items before checking out. Adjust quantities or remove products as needed.
        </p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-200">
            <thead className="bg-white/5 uppercase text-xs tracking-wider text-slate-400">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Line Total</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                    Your cart is empty. Add products from the Products page.
                  </td>
                </tr>
              )}
              {items.map((item) => (
                <tr key={item.productId} className="border-t border-white/5">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-white">{item.name}</div>
                  </td>
                  <td className="px-6 py-4">${Number(item.price ?? 0).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.productId, Number(e.target.value))}
                      className="w-20 rounded-lg bg-slate-900/60 border border-white/10 px-2 py-1 text-xs text-white focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-500/40"
                    />
                  </td>
                  <td className="px-6 py-4">
                    ${(Number(item.price ?? 0) * item.quantity).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="rounded-lg border border-rose-400/40 px-3 py-1 text-xs text-rose-200 hover:bg-rose-400/10"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {items.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-white/5 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-slate-300 text-sm">
              Items in cart:{' '}
              <span className="font-semibold text-white">{totals.itemCount}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="text-base">
                <span className="text-slate-300">Total:</span>{' '}
                <span className="font-semibold text-white">
                  ${Number(totals.subtotal ?? 0).toFixed(2)}
                </span>
              </div>
              <Link
                to="/checkout"
                className="rounded-xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-400"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;



import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import AuthAlert from '../components/AuthAlert';
import { useAuth } from '../context/AuthContext';
import { reportsAPI } from '../services/api';

function ReportsDashboard() {
  const { token } = useAuth();
  const [data, setData] = useState({
    dailySales: { totalAmount: 0, totalOrders: 0 },
    topProducts: [],
    lowStockProducts: []
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: 'info', message: '', details: [] });

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setStatus({ type: 'info', message: '', details: [] });
        const response = await reportsAPI.getSummary(token);
        setData({
          dailySales: response.dailySales || { totalAmount: 0, totalOrders: 0 },
          topProducts: response.topProducts || [],
          lowStockProducts: response.lowStockProducts || []
        });
      } catch (error) {
        setStatus({
          type: 'error',
          message: error.message || 'Failed to load reports',
          details: error.details || []
        });
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      load();
    }
  }, [token]);

  const totalSalesFormatted = useMemo(
    () => `$${Number(data.dailySales.totalAmount ?? 0).toFixed(2)}`,
    [data.dailySales.totalAmount]
  );

  const exportCsv = () => {
    const rows = [['Metric', 'Value']];
    rows.push(['Daily Total Sales', data.dailySales.totalAmount ?? 0]);
    rows.push(['Daily Orders', data.dailySales.totalOrders ?? 0]);
    rows.push(['Low-Stock Product Count', data.lowStockProducts.length]);
    rows.push([]);
    rows.push(['Top Product Name', 'Category', 'Total Quantity', 'Total Revenue']);
    data.topProducts.forEach((item) => {
      rows.push([
        item.name,
        item.category,
        item.totalQuantity,
        Number(item.totalRevenue ?? 0).toFixed(2)
      ]);
    });

    const csvContent = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'departmentalstore_report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Analytics</p>
          <h2 className="text-3xl font-bold">Reports Dashboard</h2>
          <p className="text-slate-400 max-w-2xl">
            View today&apos;s sales performance, low-stock alerts, and top-selling products.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 px-4 py-2 text-sm font-semibold text-slate-100 hover:border-sky-400 hover:text-sky-200"
        >
          Export CSV
        </button>
      </div>

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">Today&apos;s Sales</p>
          <p className="mt-2 text-3xl font-bold text-emerald-100">{totalSalesFormatted}</p>
          <p className="mt-1 text-xs text-emerald-100/80">
            {data.dailySales.totalOrders || 0} order
            {(data.dailySales.totalOrders || 0) === 1 ? '' : 's'} processed
          </p>
        </div>
        <div className="rounded-2xl border border-sky-400/20 bg-sky-500/10 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-sky-200">Top Products</p>
          <p className="mt-2 text-3xl font-bold text-sky-100">
            {data.topProducts.length || 0}
          </p>
          <p className="mt-1 text-xs text-sky-100/80">Top 5 by quantity sold (all time)</p>
        </div>
        <div className="rounded-2xl border border-amber-400/20 bg-amber-500/10 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-amber-100">Low Stock</p>
          <p className="mt-2 text-3xl font-bold text-amber-50">
            {data.lowStockProducts.length || 0}
          </p>
          <p className="mt-1 text-xs text-amber-100/80">Products at or below threshold</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
        <div className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Top Selling Products</h3>
            <p className="text-xs text-slate-400">By total quantity sold</p>
          </div>
          {data.topProducts.length === 0 ? (
            <p className="text-sm text-slate-400">No sales data available yet.</p>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.topProducts} margin={{ top: 10, right: 20, left: 0, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#cbd5f5', fontSize: 12 }}
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                  />
                  <YAxis tick={{ fill: '#cbd5f5', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#020617', borderRadius: '0.75rem', border: '1px solid #1f2937' }}
                    labelStyle={{ color: '#e5e7eb' }}
                  />
                  <Legend />
                  <Bar dataKey="totalQuantity" name="Quantity" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="totalRevenue" name="Revenue" fill="#22c55e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/5 bg-slate-900/70 backdrop-blur-xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Low Stock Products</h3>
            <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-100">
              {data.lowStockProducts.length || 0} items
            </span>
          </div>
          {data.lowStockProducts.length === 0 ? (
            <p className="text-sm text-slate-400">
              All products are above their low-stock thresholds.
            </p>
          ) : (
            <ul className="space-y-3 text-sm">
              {data.lowStockProducts.slice(0, 8).map((product) => (
                <li
                  key={product._id}
                  className="flex items-center justify-between rounded-xl border border-amber-400/20 bg-amber-500/10 px-3 py-2"
                >
                  <div>
                    <p className="font-semibold text-amber-50">{product.name}</p>
                    <p className="text-[11px] text-amber-100/80">{product.category}</p>
                  </div>
                  <div className="text-right text-xs text-amber-50">
                    <p>
                      Stock:{' '}
                      <span className="font-semibold">{product.stockQuantity}</span>
                    </p>
                    <p className="text-amber-100/70">
                      Threshold: {product.lowStockThreshold ?? 0}
                    </p>
                  </div>
                </li>
              ))}
              {data.lowStockProducts.length > 8 && (
                <li className="text-[11px] text-amber-100/80">
                  + {data.lowStockProducts.length - 8} more low-stock items
                </li>
              )}
            </ul>
          )}
        </div>
      </div>

      {loading && (
        <div className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl p-4 text-center text-slate-200">
          Loading analytics...
        </div>
      )}
    </div>
  );
}

export default ReportsDashboard;



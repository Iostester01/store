import { useEffect, useState } from 'react';
import AuthAlert from '../components/AuthAlert';
import { suppliersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const emptySupplier = {
  name: '',
  contact: '',
  email: '',
  address: ''
};

function SuppliersPage() {
  const { token, user } = useAuth();
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState(emptySupplier);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState({ type: 'info', message: '', details: [] });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const isAdmin = user?.role === 'Admin';

  const loadSuppliers = async () => {
    try {
      setLoading(true);
      setStatus({ type: 'info', message: '', details: [] });
      const response = await suppliersAPI.getAll(token);
      setSuppliers(response.suppliers || []);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to load suppliers',
        details: error.details || []
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadSuppliers();
    }
  }, [token]);

  const startCreate = () => {
    setEditingId(null);
    setForm(emptySupplier);
  };

  const startEdit = (supplier) => {
    setEditingId(supplier._id);
    setForm({
      name: supplier.name || '',
      contact: supplier.contact || '',
      email: supplier.email || '',
      address: supplier.address || ''
    });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!form.name) {
      setStatus({ type: 'error', message: 'Supplier name is required.', details: [] });
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    try {
      setSaving(true);
      setStatus({ type: 'info', message: '', details: [] });
      if (editingId) {
        const response = await suppliersAPI.update(editingId, form, token);
        setSuppliers((prev) =>
          prev.map((s) => (s._id === response.supplier._id ? response.supplier : s))
        );
        setStatus({
          type: 'success',
          message: response.message || 'Supplier updated successfully',
          details: []
        });
      } else {
        const response = await suppliersAPI.create(form, token);
        setSuppliers((prev) => [response.supplier, ...prev]);
        setStatus({
          type: 'success',
          message: response.message || 'Supplier created successfully',
          details: []
        });
      }
      setForm(emptySupplier);
      setEditingId(null);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to save supplier',
        details: error.details || []
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this supplier? This cannot be undone.')) return;

    try {
      setStatus({ type: 'info', message: '', details: [] });
      const response = await suppliersAPI.remove(id, token);
      setSuppliers((prev) => prev.filter((s) => s._id !== id));
      setStatus({
        type: 'success',
        message: response.message || 'Supplier deleted successfully',
        details: []
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Failed to delete supplier',
        details: error.details || []
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Suppliers</p>
        <h2 className="text-3xl font-bold">Supplier Management</h2>
        <p className="text-slate-400 max-w-2xl">
          Maintain supplier records and link them to products using their IDs.
        </p>
      </div>

      {!isAdmin && (
        <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          You are signed in as <span className="font-semibold">{user?.role}</span>. Only Admins can
          add, edit, or delete suppliers.
        </div>
      )}

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
        <div className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm text-slate-200">
              <thead className="bg-white/5 uppercase text-xs tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Address</th>
                  <th className="px-6 py-4">ID</th>
                  {isAdmin && <th className="px-6 py-4">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {!loading && suppliers.length === 0 && (
                  <tr>
                    <td colSpan={isAdmin ? 6 : 5} className="px-6 py-8 text-center text-slate-400">
                      No suppliers found. {isAdmin ? 'Add a new supplier using the form.' : ''}
                    </td>
                  </tr>
                )}
                {suppliers.map((supplier) => (
                  <tr key={supplier._id} className="border-t border-white/5">
                    <td className="px-6 py-4 font-semibold text-white">{supplier.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-300">
                      {supplier.contact || <span className="text-slate-500 italic">—</span>}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-300">
                      {supplier.email || <span className="text-slate-500 italic">—</span>}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-300">
                      {supplier.address || <span className="text-slate-500 italic">—</span>}
                    </td>
                    <td className="px-6 py-4 text-[10px] font-mono text-slate-400 max-w-[8rem] truncate">
                      {supplier._id}
                    </td>
                    {isAdmin && (
                      <td className="px-6 py-4 space-x-2">
                        <button
                          type="button"
                          onClick={() => startEdit(supplier)}
                          className="rounded-lg border border-sky-400/40 px-3 py-1 text-xs text-sky-200 hover:bg-sky-400/10"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(supplier._id)}
                          className="rounded-lg border border-rose-400/40 px-3 py-1 text-xs text-rose-200 hover:bg-rose-400/10"
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {loading && (
            <div className="px-6 py-4 text-center text-slate-300 border-t border-white/5">
              Loading suppliers...
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/5 bg-slate-900/60 backdrop-blur-xl shadow-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-white">
                {editingId ? 'Edit Supplier' : 'Add Supplier'}
              </h3>
              <p className="text-xs text-slate-400">
                Use the supplier ID in the product form to link products.
              </p>
            </div>
            {editingId && (
              <button
                type="button"
                onClick={startCreate}
                className="text-xs text-sky-300 hover:text-sky-200"
              >
                + New supplier
              </button>
            )}
          </div>

          {!isAdmin ? (
            <p className="text-sm text-slate-400">
              Only Admin users can manage suppliers. Contact an Admin to make changes.
            </p>
          ) : (
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200" htmlFor="name">
                  Name *
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-slate-950/60 border border-white/10 px-4 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  placeholder="Supplier name"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200" htmlFor="contact">
                  Contact
                </label>
                <input
                  id="contact"
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-slate-950/60 border border-white/10 px-4 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  placeholder="Contact person or phone"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-slate-950/60 border border-white/10 px-4 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  placeholder="contact@supplier.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200" htmlFor="address">
                  Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  value={form.address}
                  onChange={handleChange}
                  className="w-full rounded-2xl bg-slate-950/60 border border-white/10 px-4 py-2.5 text-sm text-white focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  placeholder="Address or notes"
                />
              </div>
              <button
                type="submit"
                disabled={saving}
                className="w-full rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:bg-emerald-400 disabled:bg-slate-600"
              >
                {saving ? 'Saving...' : editingId ? 'Update Supplier' : 'Create Supplier'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default SuppliersPage;



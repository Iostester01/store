import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import AuthAlert from '../components/AuthAlert';
import { productAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const emptyProduct = {
  name: '',
  price: '',
  category: '',
  stockQuantity: '',
  description: '',
  supplier: ''
};

const mapProductToForm = (product) => ({
  name: product?.name || '',
  price: product?.price ?? '',
  category: product?.category || '',
  stockQuantity: product?.stockQuantity ?? '',
  description: product?.description || '',
  supplier: product?.supplier || ''
});

function ProductFormPage() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const [form, setForm] = useState(emptyProduct);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: 'info', message: '', details: [] });

  const isEditing = useMemo(() => Boolean(params.id), [params.id]);
  const canManage = user?.role === 'Admin';

  useEffect(() => {
    if (!isEditing || !canManage) return;
    const stateProduct = location.state?.product;

    const loadProduct = async () => {
      try {
        setLoading(true);
        const response = await productAPI.getById(params.id, token);
        setForm(mapProductToForm(response.product));
      } catch (error) {
        setStatus({
          type: 'error',
          message: error.message || 'Unable to load product',
          details: error.details || []
        });
      } finally {
        setLoading(false);
      }
    };

    if (stateProduct) {
      setForm(mapProductToForm(stateProduct));
    } else {
      loadProduct();
    }
  }, [canManage, isEditing, location.state, params.id, token]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!form.name || !form.price || !form.category || !form.stockQuantity || !form.supplier) {
      setStatus({ type: 'error', message: 'Please fill in all required fields.', details: [] });
      return false;
    }
    if (Number(form.price) < 0 || Number(form.stockQuantity) < 0) {
      setStatus({ type: 'error', message: 'Price and stock must be positive values.', details: [] });
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      const payload = {
        ...form,
        price: Number(form.price),
        stockQuantity: Number(form.stockQuantity)
      };

      if (isEditing) {
        await productAPI.update(params.id, payload, token);
        setStatus({ type: 'success', message: 'Product updated successfully', details: [] });
      } else {
        await productAPI.create(payload, token);
        setStatus({ type: 'success', message: 'Product created successfully', details: [] });
        setForm(emptyProduct);
      }

      setTimeout(() => navigate('/products'), 800);
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Unable to save product',
        details: error.details || []
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!canManage) {
      setStatus({
        type: 'error',
        message: 'Only Admin users can manage products.',
        details: []
      });
    }
  }, [canManage]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Inventory</p>
        <h2 className="text-3xl font-bold">{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
        <p className="text-slate-400 max-w-2xl">Provide product details including pricing, stock, and supplier information.</p>
      </div>

      <AuthAlert type={status.type} message={status.message} details={status.details} />

      <form
        className="rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl shadow-2xl p-8 space-y-5"
        onSubmit={handleSubmit}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="name">
              Name *
            </label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              placeholder="e.g., Fresh Apples"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="category">
              Category *
            </label>
            <input
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              placeholder="Produce"
              required
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="price">
              Price *
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              placeholder="0.00"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="stockQuantity">
              Stock Quantity *
            </label>
            <input
              id="stockQuantity"
              name="stockQuantity"
              type="number"
              min="0"
              step="1"
              value={form.stockQuantity}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              placeholder="0"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="supplier">
              Supplier ID *
            </label>
            <input
              id="supplier"
              name="supplier"
              value={form.supplier}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
              placeholder="Paste Supplier Mongo ID here"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            className="w-full rounded-2xl bg-slate-900/60 border border-white/10 px-4 py-3 text-white focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            placeholder="Optional notes about the product"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={loading || user?.role !== 'Admin'}
            className="rounded-xl bg-sky-500 px-6 py-3 font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400 disabled:bg-slate-600"
          >
            {loading ? 'Saving...' : isEditing ? 'Update Product' : 'Create Product'}
          </button>
          <Link
            to="/products"
            className="rounded-xl border border-white/10 px-6 py-3 text-slate-200 hover:border-slate-200/50 transition"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default ProductFormPage;



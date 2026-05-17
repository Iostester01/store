import axios from 'axios';

const BASE_URL = (import.meta.env.VITE_API_URL || 'https://fypstore-production.up.railway.app').replace(/\/$/, '');

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

const handleError = (error) => {
  const message = error?.response?.data?.message || error.message || 'Request failed';
  const details = error?.response?.data?.errors || [];
  const err = new Error(message);
  err.details = details;
  throw err;
};

export const authAPI = {
  register: (payload) => api.post('/api/auth/register', payload).then((res) => res.data).catch(handleError),
  login: (payload) => api.post('/api/auth/login', payload).then((res) => res.data).catch(handleError)
};

export const productAPI = {
  getAll: (token) =>
    api
      .get('/api/products', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  getById: (id, token) =>
    api
      .get(`/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  create: (payload, token) =>
    api
      .post('/api/products', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  update: (id, payload, token) =>
    api
      .put(`/api/products/${id}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  remove: (id, token) =>
    api
      .delete(`/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError)
};

export const inventoryAPI = {
  getAll: (token) =>
    api
      .get('/api/inventory', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  adjustStock: (payload, token) =>
    api
      .post('/api/inventory', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  updateThreshold: (payload, token) =>
    api
      .put('/api/inventory', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError)
};

export const salesAPI = {
  createSale: (payload, token) =>
    api
      .post('/api/sales', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError)
};

export const suppliersAPI = {
  getAll: (token) =>
    api
      .get('/api/suppliers', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  create: (payload, token) =>
    api
      .post('/api/suppliers', payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  update: (id, payload, token) =>
    api
      .put(`/api/suppliers/${id}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError),
  remove: (id, token) =>
    api
      .delete(`/api/suppliers/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError)
};

export const reportsAPI = {
  getSummary: (token) =>
    api
      .get('/api/reports', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then((res) => res.data)
      .catch(handleError)
};







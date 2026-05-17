# Frontend Documentation

## Overview

The frontend is a React 18.3 single-page application (SPA) built with Vite, styled with Tailwind CSS, and using Context API for state management. It provides a user-friendly interface for browsing products, managing inventory, processing sales, and viewing reports.

## Quick Start

```bash
cd frontend
npm install
npm run dev        # Start development server (Vite)
```

Access at `http://localhost:5173` (default Vite port)

### Build for Production

```bash
npm run build      # Creates optimized build in dist/
npm run preview    # Preview production build locally
```

## Project Structure

```
frontend/
├── src/
│   ├── components/         # Reusable components
│   │   ├── AuthAlert.jsx          # Status message notifications
│   │   └── ProtectedRoute.jsx     # Route access control wrapper
│   │
│   ├── context/            # React Context API state
│   │   ├── AuthContext.jsx        # User auth state & methods
│   │   └── CartContext.jsx        # Shopping cart state
│   │
│   ├── pages/              # Page-level components (routes)
│   │   ├── Landing.jsx            # Homepage with features
│   │   ├── Login.jsx              # User login form
│   │   ├── Register.jsx           # User registration form
│   │   ├── Products.jsx           # Product listing
│   │   ├── ProductForm.jsx        # Create/edit product modal
│   │   ├── Cart.jsx               # Shopping cart display
│   │   ├── Checkout.jsx           # Order review & confirm
│   │   ├── Suppliers.jsx          # Supplier management
│   │   ├── Inventory.jsx          # Inventory dashboard
│   │   ├── ReportsDashboard.jsx   # Analytics & reports
│   │   └── Unauthorized.jsx       # 403 error page
│   │
│   ├── services/           # API integration
│   │   └── api.js                 # Axios client & endpoints
│   │
│   ├── App.jsx             # Main app component & routing
│   ├── main.jsx            # React app entry point
│   └── index.css           # Global styles
│
├── index.html              # HTML template
├── vite.config.js          # Vite build config
├── tailwind.config.cjs     # Tailwind CSS config
├── postcss.config.cjs      # PostCSS config
└── package.json            # Dependencies & scripts
```

## Core Modules

### 1. Context API (State Management)

#### `AuthContext.jsx`

Global authentication state and methods.

```javascript
const { token, user, login, register, logout, loading, error } = useAuth();
```

**State:**
- `token` - JWT bearer token
- `user` - Current user object (name, email, role)
- `loading` - API call in progress
- `error` - Authentication error message

**Methods:**
- `login(email, password)` - Authenticate user
- `register(name, email, password, role)` - Create account
- `logout()` - Clear auth state

**Features:**
- Persists token to localStorage
- Automatically sets Authorization header for API calls
- Handles token expiration

#### `CartContext.jsx`

Shopping cart state management.

```javascript
const { cart, addItem, removeItem, clearCart, cartTotal } = useCart();
```

**State:**
- `cart` - Array of cart items with quantities
- `cartTotal` - Sum of all items

**Methods:**
- `addItem(product, quantity)` - Add to cart
- `removeItem(productId)` - Remove from cart
- `clearCart()` - Empty cart
- `updateQuantity(productId, quantity)` - Change quantity

### 2. Components

#### `ProtectedRoute.jsx`

Wrapper component for route access control.

```javascript
<ProtectedRoute requiredRole="Admin">
  <AdminPanel />
</ProtectedRoute>
```

Features:
- Redirects unauthenticated users to Login
- Checks user role if `requiredRole` specified
- Redirects unauthorized users to Unauthorized page

#### `AuthAlert.jsx`

Displays status alerts (success, error, info, warning).

```javascript
<AuthAlert type="success" message="Operation completed!" />
<AuthAlert type="error" message="Something went wrong" details={errors} />
```

Props:
- `type` - Alert type: 'success', 'error', 'info', 'warning'
- `message` - Main message text
- `details` - Array of detail messages (optional)

### 3. Pages

#### `Landing.jsx`
- Homepage with feature overview
- Links to Products for guests or Dashboard for logged-in users
- Responsive hero section
- Feature highlights

#### `Login.jsx`
- Email/password login form
- Links to Register for new users
- Error handling and loading state
- Redirects to Products on success

#### `Register.jsx`
- User registration form with fields: name, email, password, role
- Role selection (Admin/Staff)
- Password confirmation
- Links to Login for existing users

#### `Products.jsx`
- List all products in table format
- Columns: Name, Category, Price, Stock, Supplier, Actions
- Search/filter (via API queries)
- Admin-only features:
  - Edit button (links to ProductForm)
  - Delete button with confirmation
- Add to Cart button for all users
- Empty state handling
- Loading indicator

#### `ProductForm.jsx`
- Create or edit product modal
- Fields: name, price, category, stock quantity, description, supplier, low stock threshold
- Form validation
- Submit creates/updates product
- Closes on success
- Shows error messages

#### `Cart.jsx`
- Display cart items with quantities
- Update quantity buttons
- Remove item button
- Cart total calculation
- Checkout button
- Empty cart message

#### `Checkout.jsx`
- Order review (items, quantities, prices)
- Total amount display
- Confirm order button
- Shows invoice number on success
- Cancellation option

#### `Suppliers.jsx`
- List all suppliers
- Create/edit/delete suppliers (Admin-only)
- Columns: Name, Email, Contact, Address, Actions

#### `Inventory.jsx`
- View current stock levels
- Update stock quantities
- View transaction history (logs)
- Low stock alerts
- Restock button

#### `ReportsDashboard.jsx`
- Analytics dashboard with:
  - Top-selling products (bar chart via Recharts)
  - Low stock items (alert list)
  - Sales summary (line chart)
  - Total sales amount
  - Date range filters
- Uses MongoDB aggregation pipelines for data

#### `Unauthorized.jsx`
- 403 error page
- Message: "You don't have permission to access this resource"
- Link back to home

### 4. API Service (`api.js`)

Centralized Axios client with pre-configured endpoints.

```javascript
const { data } = await productAPI.getAll(token);
```

**Endpoints:**

```javascript
// Auth
authAPI.register(payload)
authAPI.login(payload)
authAPI.getProfile(token)

// Products
productAPI.getAll(token)
productAPI.getById(id, token)
productAPI.create(payload, token)
productAPI.update(id, payload, token)
productAPI.remove(id, token)

// Sales
salesAPI.getAll(token)
salesAPI.create(payload, token)
salesAPI.getById(id, token)

// Inventory
inventoryAPI.getAll(token)
inventoryAPI.updateStock(id, payload, token)
inventoryAPI.getLogs(token)

// Suppliers
supplierAPI.getAll(token)
supplierAPI.getById(id, token)
supplierAPI.create(payload, token)
supplierAPI.update(id, payload, token)
supplierAPI.remove(id, token)

// Reports
reportAPI.getTopProducts(token)
reportAPI.getLowStock(token)
reportAPI.getSalesSummary(token)
```

**Features:**
- Automatic Authorization header injection
- Error handling with message extraction
- Response data validation
- Timeout configuration

## Routing

Main routes defined in `App.jsx`:

```
/                       → Landing (guest)
/login                  → Login
/register               → Register
/products               → Products (protected, all roles)
/products/new           → ProductForm (protected, Admin only)
/products/:id/edit      → ProductForm (protected, Admin only)
/cart                   → Cart (protected, all roles)
/checkout               → Checkout (protected, all roles)
/suppliers              → Suppliers (protected, Admin only)
/inventory              → Inventory (protected, Admin only)
/reports                → ReportsDashboard (protected, Admin only)
/unauthorized           → Unauthorized error page
```

## Styling

### Tailwind CSS

All components use utility classes from Tailwind CSS:

```jsx
className="flex items-center justify-between bg-slate-900 text-white"
```

### Custom Styles

Global styles in `index.css`:
- CSS variables for colors
- Typography defaults
- Animation utilities

### Theme

- **Dark Mode:** Primary color scheme with slate/blue accents
- **Colors:** 
  - Primary: Emerald (success)
  - Secondary: Sky (info)
  - Alert: Rose (error), Amber (warning)
- **Spacing:** Consistent rem-based spacing

## State Management Flow

```
User Event
    ↓
useAuth/useCart Hook
    ↓
API Call via axios
    ↓
Backend Response
    ↓
Context Update
    ↓
Component Re-render
```

## Environment Configuration

Create `.env.local` or update in `main.jsx`:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

## Authentication Flow

1. User enters login credentials
2. `useAuth().login()` called
3. Request sent to `/api/auth/login`
4. Token stored in localStorage via `AuthContext`
5. User redirected to `/products`
6. Subsequent API calls include token in header
7. Protected routes check token via `useAuth()`
8. Unauthenticated users redirected to `/login`

## Cart & Checkout Flow

1. User adds product to cart via `addItem(product, quantity)`
2. Cart stored in `CartContext`
3. User navigates to `/cart`
4. Displays cart items with total
5. User clicks "Proceed to Checkout"
6. Navigates to `/checkout`
7. User confirms order
8. `salesAPI.create()` sends to `/api/sales`
9. Backend creates sale and updates inventory
10. Cart cleared on success
11. Invoice number displayed

## Performance Optimizations

1. **Code Splitting:** Vite automatically splits routes
2. **Lazy Loading:** Components can be lazy-loaded with React.lazy()
3. **Image Optimization:** Use Vite's image imports
4. **Caching:** API responses can be cached via Context or localStorage
5. **Memoization:** Use `useMemo()` and `useCallback()` for expensive computations

## Common Patterns

### Fetching Data

```javascript
const [data, setData] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetch = async () => {
    setLoading(true);
    try {
      const response = await api.getAll(token);
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetch();
}, [token]);
```

### Form Submission

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.create(formData, token);
    setStatus({ type: 'success', message: 'Created!' });
    // Reset or navigate
  } catch (error) {
    setStatus({ type: 'error', message: error.message });
  }
};
```

### Conditional Rendering

```javascript
{canManage && <AdminButton />}
{loading && <Spinner />}
{error && <AuthAlert type="error" message={error} />}
{data.length === 0 && <EmptyState />}
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari, Chrome Android

## Development Tips

1. **Hot Module Replacement (HMR):** Vite automatically refreshes on file changes
2. **React DevTools:** Install browser extension for debugging
3. **Network Tab:** Check API requests in DevTools Network tab
4. **Console Errors:** Check browser console for debugging info
5. **localStorage:** Check stored auth token and cart state

## Testing

Add test files alongside components:

```javascript
// ProductList.test.jsx
import { render, screen } from '@testing-library/react';
import Products from './Products';

test('renders product table', () => {
  render(<Products />);
  expect(screen.getByRole('table')).toBeInTheDocument();
});
```

Run tests:
```bash
npm run test
```

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drag dist/ folder to Netlify dashboard
```

### Traditional Hosting

```bash
npm run build
# Upload dist/ folder to web server
```

Ensure API URLs point to production backend.

## Future Improvements

1. **TypeScript:** Add type safety
2. **Testing:** Implement Jest/Vitest tests
3. **E2E Testing:** Use Cypress or Playwright
4. **State Management:** Consider Redux or Zustand
5. **Error Boundaries:** Catch React errors gracefully
6. **Analytics:** Track user behavior with Mixpanel/Segment
7. **PWA:** Add offline support and installability
8. **Internationalization:** Support multiple languages
9. **Accessibility:** Improve WCAG compliance
10. **Performance:** Monitor with Lighthouse/Web Vitals

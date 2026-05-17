# Backend Documentation

## Overview

The backend is a Node.js/Express REST API that serves the DepartmentalStore frontend. It handles authentication, product management, sales processing, inventory tracking, and reporting.

## Quick Start

```bash
cd backend
npm install
npm run dev  # Start with nodemon (development)
# OR
npm start    # Start production server
```

Server runs on `http://localhost:5000` (default)

## Environment Setup

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/departmentalstore
JWT_SECRET=your-super-secret-key-change-in-production
NODE_ENV=development
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/departmentalstore |
| `JWT_SECRET` | Secret key for signing JWTs | developmentsecret |
| `NODE_ENV` | Environment (development/production) | development |

## Project Structure

```
backend/
├── controllers/        # Request handlers & business logic
├── middleware/         # Express middleware (auth, validation)
├── models/            # Mongoose schemas
├── routes/            # API route definitions
├── validators/        # Input validation rules
├── utils/             # Helper functions
├── server.js          # Express app & MongoDB setup
└── package.json       # Dependencies
```

## Core Modules

### 1. Controllers

Controllers handle incoming requests and return responses. Each file exports multiple async functions.

#### `authController.js`
- `register(req, res)` - Create new user account
- `login(req, res)` - Authenticate user and return JWT

Pattern:
```javascript
exports.functionName = async (req, res) => {
  try {
    // Logic here
    res.status(200).json({ data, message });
  } catch (error) {
    res.status(500).json({ message: 'Error message' });
  }
};
```

#### `productController.js`
- `getProducts()` - Fetch all products (sorted by creation date)
- `getProductById()` - Fetch single product
- `createProduct()` - Create new product
- `updateProduct()` - Update product details
- `deleteProduct()` - Delete product

Includes `buildProductPayload()` helper to filter allowed fields.

#### `inventoryController.js`
- `getInventory()` - View current stock levels
- `updateInventory()` - Adjust stock quantity
- `getInventoryLogs()` - View transaction history

#### `salesController.js`
- `createSale()` - Process a sale/checkout
- `getSaleById()` - Retrieve sale details
- `getSales()` - List all sales (with filters)

Automatically:
- Creates inventory logs
- Deducts from product stock
- Generates invoice number

#### `supplierController.js`
- `getAllSuppliers()` - List all suppliers
- `getSupplierById()` - Get supplier details
- `createSupplier()` - Add new supplier
- `updateSupplier()` - Update supplier info
- `deleteSupplier()` - Remove supplier

#### `reportController.js` / `reportsController.js`
- MongoDB aggregation pipelines for analytics:
  - Top-selling products
  - Low stock alerts
  - Sales summaries
  - Inventory turnover

### 2. Middleware

#### `authMiddleware.js`
- `protect()` - Verify JWT token on protected routes
- `authorizeRoles(...roles)` - Check user role (Admin/Staff)

Usage in routes:
```javascript
router.post('/path', protect, authorizeRoles('Admin'), controller.createProduct);
```

#### `validateRequest.js`
- Validates incoming request body against express-validator rules
- Returns 400 with validation errors if invalid

### 3. Models (Mongoose Schemas)

All models use timestamps (`createdAt`, `updatedAt`).

#### `User.js`
```javascript
{
  name: String (3-50 chars, required),
  email: String (unique, required),
  password: String (6+ chars, hashed),
  role: Enum('Admin', 'Staff', default: 'Staff'),
  timestamps: true
}
```

#### `Product.js`
```javascript
{
  name: String (required),
  price: Number (min: 0, required),
  category: String (required),
  stockQuantity: Number (min: 0, required),
  lowStockThreshold: Number (default: 5),
  description: String (max 500),
  supplier: ObjectId (ref: 'Supplier', required),
  createdBy: ObjectId (ref: 'User'),
  timestamps: true
}
```

#### `Sale.js`
```javascript
{
  items: [{  // SaleItem subdocument array
    product: ObjectId (ref: 'Product'),
    quantity: Number (min: 1),
    priceAtSale: Number,
    lineTotal: Number
  }],
  totalAmount: Number (required),
  processedBy: ObjectId (ref: 'User', required),
  invoiceNumber: String (unique, required),
  timestamps: true
}
```

#### `Supplier.js`
```javascript
{
  name: String (required),
  contact: String,
  email: String,
  address: String,
  timestamps: true
}
```

#### `InventoryLog.js`
```javascript
{
  product: ObjectId (ref: 'Product', required),
  change: Number (quantity changed),
  type: Enum('sale', 'restock', 'adjustment'),
  previousStock: Number,
  newStock: Number,
  performedBy: ObjectId (ref: 'User'),
  timestamps: true
}
```

### 4. Routes

Routes are organized by domain:

```
GET    /api/auth/profile      - Get current user
POST   /api/auth/register     - Create account
POST   /api/auth/login        - Login

GET    /api/products          - List all products
GET    /api/products/:id      - Get product details
POST   /api/products          - Create product (Admin)
PUT    /api/products/:id      - Update product (Admin)
DELETE /api/products/:id      - Delete product (Admin)

GET    /api/inventory         - Get current stock
POST   /api/inventory         - Update stock
GET    /api/inventory/logs    - Get transaction history

POST   /api/sales             - Create sale
GET    /api/sales             - List sales
GET    /api/sales/:id         - Get sale details

GET    /api/suppliers         - List suppliers
GET    /api/suppliers/:id     - Get supplier
POST   /api/suppliers         - Create supplier
PUT    /api/suppliers/:id     - Update supplier
DELETE /api/suppliers/:id     - Delete supplier

GET    /api/reports/top-products     - Top sellers
GET    /api/reports/low-stock        - Low stock items
GET    /api/reports/sales-summary    - Sales totals
```

### 5. Validators

Input validation using `express-validator`:

```javascript
// Example: authValidators.js
const { body } = require('express-validator');

exports.registerValidator = [
  body('name').trim().isLength({ min: 3, max: 50 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').optional().isIn(['Admin', 'Staff'])
];
```

## Common Patterns

### Error Handling

```javascript
try {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json({ product });
} catch (error) {
  console.error('Error:', error);
  res.status(500).json({ message: 'Failed to fetch product' });
}
```

### Building Payloads (Field Filtering)

```javascript
const buildProductPayload = (body = {}) => {
  const allowed = ['name', 'price', 'category', 'stockQuantity', 'description', 'supplier'];
  return allowed.reduce((acc, key) => {
    if (body[key] !== undefined) {
      acc[key] = body[key];
    }
    return acc;
  }, {});
};
```

### Async Operations

```javascript
const sales = await Sale.find()
  .populate('items.product')
  .populate('processedBy')
  .sort({ createdAt: -1 });
```

## Database Connection

MongoDB connection is established in `server.js`:

```javascript
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
```

## Testing Endpoints

Use Postman, cURL, or VS Code REST Client:

```http
### Register
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Admin",
  "email": "admin@store.com",
  "password": "password123",
  "role": "Admin"
}

### Login
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@store.com",
  "password": "password123"
}

### Create Product (with JWT)
POST http://localhost:5000/api/products
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "Laptop",
  "price": 999.99,
  "category": "Electronics",
  "stockQuantity": 10,
  "supplier": "SUPPLIER_ID"
}
```

## Debugging

1. **Check logs in console:** Look for `console.log()` and `console.error()` output
2. **MongoDB connection:** Verify `MONGODB_URI` and MongoDB is running
3. **JWT issues:** Check `JWT_SECRET` and token expiration
4. **Validation errors:** Check `express-validator` rules in validators/

## Performance Considerations

1. **Database Queries:** Use `.populate()` carefully to avoid N+1 queries
2. **Sorting:** Leverage MongoDB sorting rather than in-memory JavaScript
3. **Aggregation:** Use MongoDB aggregation pipelines for complex reports (10x faster than map/reduce)
4. **Indexing:** Add indexes to frequently queried fields (email, product name, etc.)
5. **Pagination:** Consider implementing pagination for large datasets

## Deployment

1. Set `NODE_ENV=production` in `.env`
2. Update `JWT_SECRET` to a strong random value
3. Use MongoDB Atlas for cloud database
4. Deploy to Heroku, Railway, Render, or similar
5. Set environment variables in hosting platform's dashboard

Example Heroku deployment:
```bash
heroku create departmentalstore-backend
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your-secret-key
git push heroku main
```

## Future Improvements

1. **Logging:** Implement Winston for structured logging
2. **Testing:** Add Jest/Mocha unit and integration tests
3. **OOP Refactoring:** Convert controllers to class-based services
4. **Caching:** Add Redis for session/query caching
5. **Rate Limiting:** Prevent abuse with express-rate-limit
6. **Documentation:** Swagger/OpenAPI for auto-generated API docs
7. **Error Tracking:** Integrate Sentry for error monitoring

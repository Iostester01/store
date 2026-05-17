# DepartmentalStore - Architecture Overview

## Project Structure

```
DepartmentalStore/
├── backend/
│   ├── controllers/          # Business logic handlers
│   │   ├── authController.js        # User authentication
│   │   ├── productController.js     # Product CRUD operations
│   │   ├── inventoryController.js   # Inventory management
│   │   ├── salesController.js       # Sales processing
│   │   ├── supplierController.js    # Supplier management
│   │   ├── reportController.js      # Report generation
│   │   └── reportsController.js     # Additional reports
│   ├── middleware/           # Express middleware
│   │   ├── authMiddleware.js        # JWT validation & role authorization
│   │   └── validateRequest.js       # Request validation
│   ├── models/              # Mongoose schemas & models
│   │   ├── User.js                  # User schema (Admin/Staff)
│   │   ├── Product.js               # Product schema
│   │   ├── Sale.js                  # Sale & SaleItem schemas
│   │   ├── Supplier.js              # Supplier schema
│   │   └── InventoryLog.js          # Inventory transaction log
│   ├── routes/              # API route definitions
│   │   ├── authRoutes.js            # /api/auth endpoints
│   │   ├── productRoutes.js         # /api/products endpoints
│   │   ├── inventoryRoutes.js       # /api/inventory endpoints
│   │   ├── salesRoutes.js           # /api/sales endpoints
│   │   ├── supplierRoutes.js        # /api/suppliers endpoints
│   │   └── reportRoutes.js          # /api/reports endpoints
│   ├── validators/          # Input validation schemas
│   │   ├── authValidators.js        # Auth input validation
│   │   ├── productValidators.js     # Product input validation
│   │   ├── inventoryValidators.js   # Inventory input validation
│   │   ├── salesValidators.js       # Sales input validation
│   │   └── supplierValidators.js    # Supplier input validation
│   ├── utils/               # Utility functions
│   │   └── generateToken.js         # JWT token generation
│   ├── server.js            # Express app setup & MongoDB connection
│   ├── package.json         # Backend dependencies
│   └── .env                 # Environment configuration (local)
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── AuthAlert.jsx        # Status message alert
│   │   │   └── ProtectedRoute.jsx   # Route protection wrapper
│   │   ├── context/         # React Context API state
│   │   │   ├── AuthContext.jsx      # Auth state & user info
│   │   │   └── CartContext.jsx      # Shopping cart state
│   │   ├── pages/           # Page-level components
│   │   │   ├── Landing.jsx          # Homepage
│   │   │   ├── Login.jsx            # User login
│   │   │   ├── Register.jsx         # User registration
│   │   │   ├── Products.jsx         # Product listing & management
│   │   │   ├── ProductForm.jsx      # Create/edit product
│   │   │   ├── Cart.jsx             # Shopping cart
│   │   │   ├── Checkout.jsx         # Order confirmation
│   │   │   ├── Suppliers.jsx        # Supplier management
│   │   │   ├── Inventory.jsx        # Inventory dashboard
│   │   │   ├── ReportsDashboard.jsx # Reports & analytics
│   │   │   └── Unauthorized.jsx     # 403 error page
│   │   ├── services/        # API integration layer
│   │   │   └── api.js               # Axios API client & endpoints
│   │   ├── App.jsx          # Main app component & routing
│   │   ├── main.jsx         # React app entry point
│   │   └── index.css        # Global styles
│   ├── index.html           # HTML entry point
│   ├── package.json         # Frontend dependencies
│   ├── vite.config.js       # Vite dev server config
│   ├── tailwind.config.cjs  # Tailwind CSS config
│   └── postcss.config.cjs   # PostCSS config
│
├── README.md                # Quick start guide
├── ARCHITECTURE.md          # This file - project structure
├── BACKEND.md               # Backend detailed docs
├── FRONTEND.md              # Frontend detailed docs
├── API.md                   # API endpoints reference
├── DATABASE.md              # Database schema docs
└── .gitignore               # Git ignore patterns
```

## Technology Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Password Security:** bcryptjs
- **Validation:** express-validator
- **Config:** dotenv
- **Dev Tools:** nodemon

### Frontend
- **Framework:** React 18.3
- **Build Tool:** Vite
- **Routing:** React Router v6
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Charts:** Recharts
- **DOM Rendering:** React DOM

## Design Patterns

### Backend
- **MVC Architecture:** Models → Controllers → Routes
- **Middleware Pattern:** Authentication, validation, error handling
- **Service Layer:** Functional controllers export methods
- **Async/Await:** Non-blocking I/O with try/catch error handling
- **Repository Pattern:** Mongoose models act as data access layer

### Frontend
- **Component-Based:** Modular reusable React components
- **Context API:** Global state management (Auth, Cart)
- **Custom Hooks:** Hooks for consuming contexts (`useAuth`, `useCart`)
- **Service Layer:** Centralized API client in `api.js`
- **Protected Routes:** Role-based access control via `ProtectedRoute.jsx`

## Data Flow

### Authentication Flow
1. User registers/logs in via `Login.jsx`
2. Request sent to `/api/auth/register` or `/api/auth/login`
3. Backend hashes password (bcryptjs) and generates JWT token
4. Token stored in browser (localStorage via `AuthContext`)
5. Subsequent requests include token in `Authorization: Bearer <token>` header
6. `authMiddleware.js` validates token on protected routes

### Product/Sales Flow
1. User views products on `Products.jsx`
2. `productAPI.getAll()` fetches products from `/api/products`
3. Products displayed and can be added to cart (stored in `CartContext`)
4. Checkout triggers `salesAPI.create()` to `/api/sales`
5. Backend creates sale record and updates inventory logs
6. Reports aggregated from MongoDB using aggregation pipelines

## Key Dependencies

| Package | Purpose | Version |
|---------|---------|---------|
| express | Web framework | 4.19.0 |
| mongoose | MongoDB ODM | 8.3.0 |
| jsonwebtoken | JWT auth | 9.0.2 |
| bcryptjs | Password hashing | 2.4.3 |
| axios | HTTP client | 1.7.2 |
| react | UI framework | 18.3.0 |
| vite | Build tool | 5.2.0 |
| tailwindcss | CSS framework | 3.4.4 |

## Security Considerations

1. **Password Hashing:** bcryptjs with salt rounds
2. **JWT Tokens:** Signed with secret, verified on protected routes
3. **Role-Based Access:** Admin/Staff roles enforced via middleware
4. **Environment Variables:** Sensitive config in `.env`
5. **CORS:** Cross-origin requests validated
6. **Input Validation:** express-validator in middleware/controllers

## Scalability & Future Improvements

1. **Caching:** Redis for session/data caching
2. **Logging:** Winston/Morgan for structured logging
3. **Testing:** Jest/Mocha for unit & integration tests
4. **Documentation:** OpenAPI/Swagger for API docs
5. **CI/CD:** GitHub Actions or similar for automated testing/deployment
6. **Database Indexing:** Optimize frequently queried fields
7. **OOP Refactoring:** Convert to class-based services
8. **DSA Implementation:** Custom data structures for search/sorting

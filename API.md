# API Reference

## Base URL

```
http://localhost:5000/api
```

## Authentication

All endpoints except `/auth/register` and `/auth/login` require a JWT token in the `Authorization` header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

Obtain token via `/auth/login` or `/auth/register`.

## Response Format

All responses are JSON:

**Success (2xx):**
```json
{
  "data": {...},
  "message": "Operation successful"
}
```

**Error (4xx/5xx):**
```json
{
  "message": "Error description"
}
```

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 500 | Server Error - Unexpected error |

---

## Authentication Endpoints

### Register User

**POST** `/auth/register`

Create a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "role": "Admin"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Registration successful"
}
```

**Validation:**
- `name`: 3-50 characters, required
- `email`: Valid email, unique, required
- `password`: Minimum 6 characters, required
- `role`: 'Admin' or 'Staff', default 'Staff'

---

### Login User

**POST** `/auth/login`

Authenticate and receive JWT token.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Response (200):**
```json
{
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

**Error (401):**
```json
{
  "message": "Invalid credentials"
}
```

---

## Product Endpoints

### List All Products

**GET** `/products`

Retrieve all products sorted by creation date (newest first).

**Response (200):**
```json
{
  "products": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Laptop",
      "price": 999.99,
      "category": "Electronics",
      "stockQuantity": 5,
      "lowStockThreshold": 5,
      "description": "High-performance laptop",
      "supplier": "507f1f77bcf86cd799439012",
      "createdBy": "507f1f77bcf86cd799439010",
      "createdAt": "2024-02-20T10:00:00Z",
      "updatedAt": "2024-02-20T10:00:00Z"
    }
  ]
}
```

---

### Get Product by ID

**GET** `/products/:id`

Retrieve a single product by ID.

**Parameters:**
- `id` (URL) - Product MongoDB ObjectId

**Response (200):**
```json
{
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "stockQuantity": 5,
    "lowStockThreshold": 5,
    "description": "High-performance laptop",
    "supplier": "507f1f77bcf86cd799439012",
    "createdBy": "507f1f77bcf86cd799439010",
    "createdAt": "2024-02-20T10:00:00Z",
    "updatedAt": "2024-02-20T10:00:00Z"
  }
}
```

**Error (404):**
```json
{
  "message": "Product not found"
}
```

---

### Create Product

**POST** `/products`

Create a new product. **Admin only**.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "name": "Laptop",
  "price": 999.99,
  "category": "Electronics",
  "stockQuantity": 10,
  "lowStockThreshold": 5,
  "description": "High-performance laptop",
  "supplier": "507f1f77bcf86cd799439012"
}
```

**Response (201):**
```json
{
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "stockQuantity": 10,
    "lowStockThreshold": 5,
    "description": "High-performance laptop",
    "supplier": "507f1f77bcf86cd799439012",
    "createdBy": "507f1f77bcf86cd799439010",
    "createdAt": "2024-02-20T10:00:00Z",
    "updatedAt": "2024-02-20T10:00:00Z"
  },
  "message": "Product created successfully"
}
```

**Validation:**
- `name`: Required, max 100 chars
- `price`: Required, minimum 0
- `category`: Required, max 50 chars
- `stockQuantity`: Required, minimum 0
- `supplier`: Required, valid ObjectId
- `lowStockThreshold`: Default 5
- `description`: Optional, max 500 chars

---

### Update Product

**PUT** `/products/:id`

Update product details. **Admin only**.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "price": 1099.99,
  "stockQuantity": 8,
  "description": "Updated description"
}
```

**Response (200):**
```json
{
  "product": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Laptop",
    "price": 1099.99,
    "category": "Electronics",
    "stockQuantity": 8,
    "lowStockThreshold": 5,
    "description": "Updated description",
    "supplier": "507f1f77bcf86cd799439012",
    "createdBy": "507f1f77bcf86cd799439010",
    "createdAt": "2024-02-20T10:00:00Z",
    "updatedAt": "2024-02-20T14:30:00Z"
  },
  "message": "Product updated successfully"
}
```

---

### Delete Product

**DELETE** `/products/:id`

Delete a product. **Admin only**.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Product deleted successfully"
}
```

---

## Sales Endpoints

### Create Sale (Checkout)

**POST** `/sales`

Process a new sale/order. Automatically updates inventory.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "items": [
    {
      "product": "507f1f77bcf86cd799439011",
      "quantity": 2,
      "priceAtSale": 999.99
    }
  ],
  "totalAmount": 1999.98
}
```

**Response (201):**
```json
{
  "sale": {
    "_id": "607f1f77bcf86cd799439020",
    "items": [
      {
        "product": "507f1f77bcf86cd799439011",
        "quantity": 2,
        "priceAtSale": 999.99,
        "lineTotal": 1999.98
      }
    ],
    "totalAmount": 1999.98,
    "processedBy": "507f1f77bcf86cd799439010",
    "invoiceNumber": "INV-2024-0001",
    "createdAt": "2024-02-20T10:30:00Z",
    "updatedAt": "2024-02-20T10:30:00Z"
  },
  "message": "Sale created successfully"
}
```

**Side Effects:**
- Creates InventoryLog entries for each item
- Reduces product stock by quantity sold
- Generates unique invoice number

---

### Get All Sales

**GET** `/sales`

List all sales with pagination/filtering.

**Query Parameters:**
- `limit` (optional) - Items per page, default 50
- `skip` (optional) - Items to skip, default 0

**Response (200):**
```json
{
  "sales": [
    {
      "_id": "607f1f77bcf86cd799439020",
      "items": [...],
      "totalAmount": 1999.98,
      "processedBy": "507f1f77bcf86cd799439010",
      "invoiceNumber": "INV-2024-0001",
      "createdAt": "2024-02-20T10:30:00Z",
      "updatedAt": "2024-02-20T10:30:00Z"
    }
  ]
}
```

---

### Get Sale by ID

**GET** `/sales/:id`

Retrieve a specific sale with populated product details.

**Response (200):**
```json
{
  "sale": {
    "_id": "607f1f77bcf86cd799439020",
    "items": [
      {
        "product": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "Laptop",
          "price": 999.99
        },
        "quantity": 2,
        "priceAtSale": 999.99,
        "lineTotal": 1999.98
      }
    ],
    "totalAmount": 1999.98,
    "processedBy": {...},
    "invoiceNumber": "INV-2024-0001",
    "createdAt": "2024-02-20T10:30:00Z"
  }
}
```

---

## Inventory Endpoints

### Get Inventory

**GET** `/inventory`

View current stock levels for all products.

**Response (200):**
```json
{
  "inventory": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Laptop",
      "stockQuantity": 5,
      "lowStockThreshold": 5,
      "isLowStock": true,
      "category": "Electronics"
    }
  ]
}
```

---

### Update Inventory

**POST** `/inventory`

Manually adjust stock quantity. **Admin only**.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "productId": "507f1f77bcf86cd799439011",
  "quantity": 15,
  "type": "restock"
}
```

**Response (200):**
```json
{
  "message": "Inventory updated successfully",
  "newStock": 15,
  "previousStock": 10
}
```

**Types:**
- `restock` - Restocking inventory
- `adjustment` - Manual adjustment
- `sale` - Sale transaction (automatic)

---

### Get Inventory Logs

**GET** `/inventory/logs`

View transaction history for inventory changes.

**Response (200):**
```json
{
  "logs": [
    {
      "_id": "707f1f77bcf86cd799439030",
      "product": "507f1f77bcf86cd799439011",
      "change": -2,
      "type": "sale",
      "previousStock": 7,
      "newStock": 5,
      "performedBy": "507f1f77bcf86cd799439010",
      "createdAt": "2024-02-20T10:30:00Z"
    }
  ]
}
```

---

## Supplier Endpoints

### List All Suppliers

**GET** `/suppliers`

Retrieve all suppliers.

**Response (200):**
```json
{
  "suppliers": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "TechSupply Inc.",
      "contact": "+1-800-555-0123",
      "email": "supply@techsupply.com",
      "address": "123 Tech Street, Silicon Valley, CA",
      "createdAt": "2024-02-15T08:00:00Z",
      "updatedAt": "2024-02-15T08:00:00Z"
    }
  ]
}
```

---

### Get Supplier by ID

**GET** `/suppliers/:id`

Retrieve a single supplier.

**Response (200):**
```json
{
  "supplier": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "TechSupply Inc.",
    "contact": "+1-800-555-0123",
    "email": "supply@techsupply.com",
    "address": "123 Tech Street, Silicon Valley, CA",
    "createdAt": "2024-02-15T08:00:00Z",
    "updatedAt": "2024-02-15T08:00:00Z"
  }
}
```

---

### Create Supplier

**POST** `/suppliers`

Create a new supplier. **Admin only**.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "name": "TechSupply Inc.",
  "contact": "+1-800-555-0123",
  "email": "supply@techsupply.com",
  "address": "123 Tech Street, Silicon Valley, CA"
}
```

**Response (201):**
```json
{
  "supplier": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "TechSupply Inc.",
    "contact": "+1-800-555-0123",
    "email": "supply@techsupply.com",
    "address": "123 Tech Street, Silicon Valley, CA",
    "createdAt": "2024-02-15T08:00:00Z",
    "updatedAt": "2024-02-15T08:00:00Z"
  }
}
```

---

### Update Supplier

**PUT** `/suppliers/:id`

Update supplier information. **Admin only**.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "contact": "+1-800-555-0124",
  "email": "newsupply@techsupply.com"
}
```

**Response (200):**
```json
{
  "supplier": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "TechSupply Inc.",
    "contact": "+1-800-555-0124",
    "email": "newsupply@techsupply.com",
    "address": "123 Tech Street, Silicon Valley, CA",
    "createdAt": "2024-02-15T08:00:00Z",
    "updatedAt": "2024-02-20T12:00:00Z"
  }
}
```

---

### Delete Supplier

**DELETE** `/suppliers/:id`

Remove a supplier. **Admin only**.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "message": "Supplier deleted successfully"
}
```

---

## Report Endpoints

### Get Top-Selling Products

**GET** `/reports/top-products`

List products sorted by quantity sold (descending).

**Query Parameters:**
- `limit` (optional) - Number of results, default 10

**Response (200):**
```json
{
  "topProducts": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Laptop",
      "totalQuantity": 25,
      "totalRevenue": 24999.75
    }
  ]
}
```

---

### Get Low Stock Items

**GET** `/reports/low-stock`

List products below low stock threshold.

**Response (200):**
```json
{
  "lowStockItems": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Laptop",
      "stockQuantity": 3,
      "lowStockThreshold": 5,
      "category": "Electronics"
    }
  ]
}
```

---

### Get Sales Summary

**GET** `/reports/sales-summary`

Sales aggregation with daily/monthly breakdown.

**Query Parameters:**
- `period` (optional) - 'day', 'month', 'year'. Default: 'month'

**Response (200):**
```json
{
  "salesSummary": [
    {
      "_id": "2024-02",
      "totalAmount": 49999.50,
      "totalSales": 50,
      "averageSale": 999.99
    }
  ],
  "totalAmount": 49999.50
}
```

---

## Error Codes & Messages

| Code | Message | Solution |
|------|---------|----------|
| 400 | Validation failed | Check request body against schema |
| 401 | Not authorized | Provide valid JWT token |
| 403 | Insufficient permissions | Login as Admin or required role |
| 404 | Not found | Verify resource ID exists |
| 409 | User already exists | Use different email or login |
| 500 | Server error | Check backend logs |

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Admin",
    "email": "admin@store.com",
    "password": "password123",
    "role": "Admin"
  }'
```

### Get Products
```bash
curl -X GET http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Create Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "stockQuantity": 10,
    "supplier": "SUPPLIER_ID"
  }'
```

---

## Rate Limiting

Currently no rate limiting implemented. Consider adding `express-rate-limit` for production.

---

## Pagination

Add to any GET endpoint with list results:

```
?skip=0&limit=20
```

Default limit: 50 items per page.

---

## Sorting

Add to query parameters:

```
?sort=name  (ascending)
?sort=-price  (descending by price)
```

Default sort: by creation date descending.

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-02-20 | Initial release |

---

## Support

For issues, bugs, or feature requests, contact the development team or open an issue on the project repository.

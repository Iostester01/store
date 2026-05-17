# Database Schema Documentation

## Database: MongoDB (departmentalstore)

This document describes all Mongoose schemas and data models used in the DepartmentalStore application.

---

## Collections Overview

| Collection | Purpose | Records |
|------------|---------|---------|
| `users` | User accounts (Admin/Staff) | Managed by auth system |
| `products` | Product catalog | ~100-1000 |
| `suppliers` | Supplier information | ~50-200 |
| `sales` | Completed transactions | Grows over time |
| `inventorylogs` | Stock change history | 100+ per day |

---

## User Schema

**Collection:** `users`

Stores user account information and authentication details.

```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
    // Note: Always stored hashed (bcryptjs)
  },
  role: {
    type: String,
    enum: ['Admin', 'Staff'],
    default: 'Staff'
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
// Unique email index (auto-created by unique: true)
db.users.createIndex({ email: 1 }, { unique: true })
```

### Example Document

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439010"),
  "name": "John Admin",
  "email": "admin@store.com",
  "password": "$2a$10$... (hashed)",
  "role": "Admin",
  "createdAt": ISODate("2024-02-15T08:00:00Z"),
  "updatedAt": ISODate("2024-02-15T08:00:00Z")
}
```

### Constraints

1. Email must be unique
2. Password must be at least 6 characters (enforced on frontend)
3. Role must be Admin or Staff
4. Name length: 3-50 characters

---

## Product Schema

**Collection:** `products`

Stores product information, pricing, and stock details.

```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  stockQuantity: {
    type: Number,
    required: true,
    min: 0
  },
  lowStockThreshold: {
    type: Number,
    default: 5,
    min: 0
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  supplier: {
    type: ObjectId,
    ref: 'Supplier',
    required: true
  },
  createdBy: {
    type: ObjectId,
    ref: 'User'
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
// Recommended indexes for performance
db.products.createIndex({ name: 1 })
db.products.createIndex({ category: 1 })
db.products.createIndex({ supplier: 1 })
db.products.createIndex({ createdAt: -1 })
```

### Example Document

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "name": "Dell XPS 13 Laptop",
  "price": 999.99,
  "category": "Electronics",
  "stockQuantity": 5,
  "lowStockThreshold": 5,
  "description": "High-performance ultrabook with Intel Core i7",
  "supplier": ObjectId("507f1f77bcf86cd799439012"),
  "createdBy": ObjectId("507f1f77bcf86cd799439010"),
  "createdAt": ISODate("2024-02-15T10:00:00Z"),
  "updatedAt": ISODate("2024-02-20T14:30:00Z")
}
```

### Queries

```javascript
// Find products with low stock
db.products.find({ 
  stockQuantity: { $lte: "$lowStockThreshold" } 
})

// Find products by category
db.products.find({ category: "Electronics" })

// Find products by supplier
db.products.find({ supplier: ObjectId("507f1f77bcf86cd799439012") })
```

---

## Supplier Schema

**Collection:** `suppliers`

Stores supplier company information.

```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  contact: {
    type: String,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    maxlength: 100
  },
  address: {
    type: String,
    trim: true,
    maxlength: 200
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
db.suppliers.createIndex({ name: 1 })
db.suppliers.createIndex({ email: 1 })
```

### Example Document

```json
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "name": "TechSupply Inc.",
  "contact": "+1-800-555-0123",
  "email": "supply@techsupply.com",
  "address": "123 Tech Street, Silicon Valley, CA 94305",
  "createdAt": ISODate("2024-02-01T08:00:00Z"),
  "updatedAt": ISODate("2024-02-01T08:00:00Z")
}
```

---

## Sale Schema

**Collection:** `sales`

Stores completed sales transactions with line items.

```javascript
// SaleItem Subdocument (nested in items array)
{
  product: {
    type: ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  priceAtSale: {
    type: Number,
    required: true,
    min: 0
  },
  lineTotal: {
    type: Number,
    required: true,
    min: 0
  },
  _id: false  // No separate ID for subdocument
}

// Sale Main Document
{
  _id: ObjectId,
  items: [ SaleItem ],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  processedBy: {
    type: ObjectId,
    ref: 'User',
    required: true
  },
  invoiceNumber: {
    type: String,
    required: true,
    unique: true
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
// Unique invoice index
db.sales.createIndex({ invoiceNumber: 1 }, { unique: true })

// Performance indexes
db.sales.createIndex({ createdAt: -1 })
db.sales.createIndex({ processedBy: 1 })
```

### Example Document

```json
{
  "_id": ObjectId("607f1f77bcf86cd799439020"),
  "items": [
    {
      "product": ObjectId("507f1f77bcf86cd799439011"),
      "quantity": 2,
      "priceAtSale": 999.99,
      "lineTotal": 1999.98
    },
    {
      "product": ObjectId("507f1f77bcf86cd799439013"),
      "quantity": 1,
      "priceAtSale": 49.99,
      "lineTotal": 49.99
    }
  ],
  "totalAmount": 2049.97,
  "processedBy": ObjectId("507f1f77bcf86cd799439010"),
  "invoiceNumber": "INV-2024-0001",
  "createdAt": ISODate("2024-02-20T10:30:00Z"),
  "updatedAt": ISODate("2024-02-20T10:30:00Z")
}
```

### Queries

```javascript
// Find sales for a specific user
db.sales.find({ processedBy: ObjectId("507f1f77bcf86cd799439010") })

// Find sales in a date range
db.sales.find({
  createdAt: {
    $gte: ISODate("2024-02-01T00:00:00Z"),
    $lt: ISODate("2024-03-01T00:00:00Z")
  }
})

// Sales with populated product details
db.sales.aggregate([
  { $lookup: {
    from: "products",
    localField: "items.product",
    foreignField: "_id",
    as: "populatedItems"
  }}
])
```

---

## InventoryLog Schema

**Collection:** `inventorylogs`

Tracks all inventory changes (sales, restocking, adjustments).

```javascript
{
  _id: ObjectId,
  product: {
    type: ObjectId,
    ref: 'Product',
    required: true
  },
  change: {
    type: Number,
    required: true
    // Positive = restock, Negative = sale/adjustment
  },
  type: {
    type: String,
    enum: ['sale', 'restock', 'adjustment'],
    required: true
  },
  previousStock: {
    type: Number,
    required: true
  },
  newStock: {
    type: Number,
    required: true
  },
  performedBy: {
    type: ObjectId,
    ref: 'User'
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
db.inventorylogs.createIndex({ product: 1, createdAt: -1 })
db.inventorylogs.createIndex({ type: 1 })
db.inventorylogs.createIndex({ performedBy: 1 })
```

### Example Document

```json
{
  "_id": ObjectId("707f1f77bcf86cd799439030"),
  "product": ObjectId("507f1f77bcf86cd799439011"),
  "change": -2,
  "type": "sale",
  "previousStock": 7,
  "newStock": 5,
  "performedBy": ObjectId("507f1f77bcf86cd799439010"),
  "createdAt": ISODate("2024-02-20T10:30:00Z"),
  "updatedAt": ISODate("2024-02-20T10:30:00Z")
}
```

### Queries

```javascript
// Find all changes for a product
db.inventorylogs.find({ product: ObjectId("507f1f77bcf86cd799439011") })
  .sort({ createdAt: -1 })

// Find all sales (type = 'sale')
db.inventorylogs.find({ type: 'sale' })

// Calculate total stock consumed by sales
db.inventorylogs.aggregate([
  { $match: { type: 'sale' } },
  { $group: {
    _id: '$product',
    totalSold: { $sum: '$change' }
  }}
])
```

---

## Relationships (Foreign Keys)

```
User
  ├─ Product.createdBy → User
  ├─ Sale.processedBy → User
  └─ InventoryLog.performedBy → User

Product
  ├─ Product.supplier → Supplier
  └─ Sale.items[].product → Product

Supplier
  └─ Product.supplier ← Product

Sale
  ├─ Sale.items[].product → Product
  └─ Sale.processedBy → User

InventoryLog
  ├─ InventoryLog.product → Product
  └─ InventoryLog.performedBy → User
```

---

## Common Aggregation Pipelines

### Top-Selling Products

```javascript
db.inventorylogs.aggregate([
  { $match: { type: 'sale' } },
  { $group: {
    _id: '$product',
    totalQuantity: { $sum: { $multiply: [-1, '$change'] } }
  }},
  { $sort: { totalQuantity: -1 } },
  { $limit: 10 },
  { $lookup: {
    from: "products",
    localField: "_id",
    foreignField: "_id",
    as: "product"
  }},
  { $unwind: '$product' },
  { $project: {
    _id: 1,
    name: '$product.name',
    totalQuantity: 1
  }}
])
```

### Low Stock Items

```javascript
db.products.aggregate([
  { $match: {
    $expr: { $lte: ['$stockQuantity', '$lowStockThreshold'] }
  }},
  { $sort: { stockQuantity: 1 } },
  { $lookup: {
    from: "suppliers",
    localField: "supplier",
    foreignField: "_id",
    as: "supplierInfo"
  }},
  { $unwind: '$supplierInfo' },
  { $project: {
    name: 1,
    stockQuantity: 1,
    lowStockThreshold: 1,
    supplier: '$supplierInfo.name'
  }}
])
```

### Sales Summary by Month

```javascript
db.sales.aggregate([
  { $group: {
    _id: {
      $dateToString: {
        format: "%Y-%m",
        date: '$createdAt'
      }
    },
    totalAmount: { $sum: '$totalAmount' },
    totalSales: { $sum: 1 },
    averageSale: { $avg: '$totalAmount' }
  }},
  { $sort: { _id: -1 } }
])
```

### Inventory Turnover Rate

```javascript
db.inventorylogs.aggregate([
  { $match: { type: 'sale', createdAt: {
    $gte: ISODate("2024-01-01T00:00:00Z"),
    $lt: ISODate("2024-02-01T00:00:00Z")
  }}},
  { $group: {
    _id: '$product',
    unitsSold: { $sum: { $multiply: [-1, '$change'] } }
  }},
  { $lookup: {
    from: "products",
    localField: "_id",
    foreignField: "_id",
    as: "product"
  }},
  { $unwind: '$product' },
  { $project: {
    product: '$product.name',
    unitsSold: 1,
    category: '$product.category'
  }},
  { $sort: { unitsSold: -1 } }
])
```

---

## Data Integrity & Validation

### Constraints

1. **Unique Constraints:**
   - `users.email` - Must be globally unique
   - `sales.invoiceNumber` - Must be globally unique

2. **Required Fields:**
   - All models have required core fields (checked by schema)
   - Validation happens at controller level via express-validator

3. **Reference Integrity:**
   - `Product.supplier` must reference existing Supplier
   - `Sale.items[].product` must reference existing Product
   - Foreign key deletions may cascade (define on routes)

### Referential Integrity

Consider implementing deletion cascades:

```javascript
// Option 1: Prevent deletion if referenced
db.suppliers.deleteOne({ _id: supplierId });
// Returns 0 if products reference this supplier

// Option 2: Cascade delete products when supplier deleted
// (Implement in controller)
await Product.deleteMany({ supplier: supplierId });
```

---

## Backup & Recovery

### Export Data

```bash
# Export all collections
mongoexport --db departmentalstore --collection users --out users.json
mongoexport --db departmentalstore --collection products --out products.json
mongoexport --db departmentalstore --collection sales --out sales.json
```

### Import Data

```bash
mongoimport --db departmentalstore --collection users --file users.json
```

### Backup Database

```bash
# Full database backup
mongodump --db departmentalstore --out ./backup

# Restore from backup
mongorestore --db departmentalstore ./backup/departmentalstore
```

---

## Performance Optimization

### Recommended Indexes

```javascript
// User
db.users.createIndex({ email: 1 }, { unique: true })

// Product (most critical)
db.products.createIndex({ category: 1 })
db.products.createIndex({ supplier: 1 })
db.products.createIndex({ createdAt: -1 })
db.products.createIndex({ 
  stockQuantity: 1, 
  lowStockThreshold: 1 
})

// Sale
db.sales.createIndex({ invoiceNumber: 1 }, { unique: true })
db.sales.createIndex({ createdAt: -1 })
db.sales.createIndex({ processedBy: 1 })

// InventoryLog
db.inventorylogs.createIndex({ product: 1, createdAt: -1 })
db.inventorylogs.createIndex({ type: 1 })
db.inventorylogs.createIndex({ createdAt: -1 })
```

### Query Performance Tips

1. Always use indexes on frequently queried fields
2. Use projection to return only needed fields
3. Batch writes for bulk operations
4. Use aggregation pipelines for complex reports
5. Avoid N+1 queries by using `.populate()`

---

## Monitoring & Statistics

### Collection Sizes

```javascript
// Get collection sizes
Object.keys(db.getCollectionStats("users")).forEach(col => {
  const stats = db[col].stats();
  console.log(`${col}: ${stats.size} bytes, ${stats.count} documents`);
});
```

### Index Usage

```javascript
// Monitor index usage
db.products.aggregate([{ $indexStats: {} }])
```

### Slow Queries

Enable query profiling:

```javascript
db.setProfilingLevel(1, { slowms: 100 })
db.system.profile.find().limit(5).sort({ ts: -1 }).pretty()
```

---

## Version Control & Schema Changes

Current schema version: **1.0.0**

### Migration Strategy

For schema changes in production:

1. Create new field with default value
2. Migrate existing data
3. Remove old field after verification
4. Update application code

Example:

```javascript
// Add new field
db.products.updateMany({}, { $set: { sku: "UNKNOWN" } })

// Once migrated, remove old field
db.products.updateMany({}, { $unset: { oldField: "" } })
```

---

## Further Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Aggregation Framework](https://docs.mongodb.com/manual/aggregation/)
- [MongoDB Performance Best Practices](https://docs.mongodb.com/manual/administration/analyzing-mongodb-performance/)

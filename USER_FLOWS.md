# DepartmentalStore - User Flows & Journeys

## Complete User Workflows

This document shows **step-by-step** how different types of users interact with the system.

---

## 1️⃣ CUSTOMER / SHOPPER FLOW

### Scenario: Customer wants to buy products

```
START
  ↓
[Arriving at System]
  ├─ Has account? 
  │   ├─ YES → Go to Step 2: Login
  │   └─ NO → Go to Step 1: Create Account
  ↓
[Step 1: CREATE ACCOUNT]
  ├─ Click "Sign Up"
  ├─ Enter Name
  ├─ Enter Email
  ├─ Enter Password
  ├─ Select Role (Customer/Staff)
  ├─ Click "Create Account"
  └─ Account Created ✓
  ↓
[Step 2: LOGIN]
  ├─ Enter Email
  ├─ Enter Password
  ├─ Click "Log In"
  └─ Successfully Logged In ✓
  ↓
[Step 3: BROWSE PRODUCTS]
  ├─ Click "Products" Menu
  ├─ See Product List
  ├─ Can View:
  │   ├─ Product Name
  │   ├─ Price
  │   ├─ Category
  │   ├─ Stock Availability
  │   └─ Description
  └─ Found Desired Product? 
      ├─ YES → Go to Step 4
      └─ NO → Continue Browsing
  ↓
[Step 4: ADD TO CART]
  ├─ Click "Add to Cart" Button
  ├─ Product Added ✓
  ├─ Want More Items?
  │   ├─ YES → Go back to Step 3
  │   └─ NO → Go to Step 5
  ↓
[Step 5: VIEW CART]
  ├─ Click "Cart" Menu
  ├─ See All Items Added:
  │   ├─ Item Name
  │   ├─ Price
  │   ├─ Quantity
  │   └─ Total
  ├─ Can Remove Items if Needed
  └─ Ready to Checkout?
      ├─ YES → Go to Step 6
      └─ NO → Continue Shopping (Step 3)
  ↓
[Step 6: CHECKOUT]
  ├─ Click "Proceed to Checkout"
  ├─ Review Order Details
  ├─ See Final Total
  ├─ Click "Confirm Order"
  ├─ Order Processing...
  ├─ Order Complete ✓
  └─ Get Invoice Number (Save this!)
  ↓
[Step 7: PURCHASE COMPLETE]
  ├─ See Success Message
  ├─ Invoice Number Displayed
  ├─ Items Removed from Cart
  └─ Can View Order in "Sales History"
  ↓
END
```

### Key Points for Customer:
- **Before buying:** Browse, check stock, add items
- **While buying:** Review cart, confirm order
- **After buying:** Save invoice number, can view order history

---

## 2️⃣ STAFF MEMBER FLOW

### Scenario: Store staff helps customers and manages store

```
START
  ↓
[LOGIN]
  ├─ Enter Email & Password
  └─ Successfully Logged In
  ↓
[STORE OPENS - Morning Check]
  ├─ Check Inventory Levels
  │   ├─ Click "Inventory"
  │   ├─ Review Stock Quantities
  │   └─ Note Low Stock Items
  ├─ Check for Customer Orders
  │   ├─ Click "Sales" History
  │   └─ See Previous Day's Sales
  └─ Staff Ready!
  ↓
[DURING STORE HOURS]
  ├─ CUSTOMER WANTS TO BUY
  │   ├─ Search for Product
  │   ├─ Check if In Stock
  │   ├─ Add Items to Cart (for customer)
  │   └─ Process Checkout
  │       ├─ Review Items & Total
  │       ├─ Click "Confirm Order"
  │       └─ Get Invoice Number
  │           └─ Give to Customer!
  │
  ├─ INVENTORY CHECK DURING DAY
  │   ├─ Click "Inventory"
  │   ├─ Look for Low Stock Warning
  │   └─ Inform Administrator
  │
  └─ CUSTOMER INQUIRY
      ├─ Search Product
      ├─ Check Price
      ├─ Show Availability
      └─ Answer Questions
  ↓
[STORE CLOSES - Evening Check]
  ├─ Check Today's Sales
  │   ├─ Click "Sales"
  │   ├─ See How Many Orders Today
  │   └─ Total Revenue
  ├─ Note Any Stock Issues
  └─ Report to Administrator
  ↓
[LOGOUT]
  ├─ Click "Logout"
  └─ Session Ended
  ↓
END
```

### Daily Tasks for Staff:
1. **Morning:** Check inventory, see if products are available
2. **During Day:** Help customers, process purchases
3. **Afternoon:** Monitor stock, note low items
4. **Evening:** Review sales, report issues

---

## 3️⃣ ADMINISTRATOR FLOW

### Scenario: Manager/Admin runs the entire store

```
START
  ↓
[LOGIN]
  └─ Enter Credentials & Login
  ↓
[DASHBOARD / Main View]
  ├─ See Overview of:
  │   ├─ Total Sales Today
  │   ├─ Products in Stock
  │   ├─ Low Stock Alerts
  │   └─ Recent Orders
  ↓
[TASK 1: MANAGE PRODUCTS]
  ├─ Click "Products"
  ├─ See All Products
  ├─ Can:
  │   ├─ VIEW Product Details
  │   ├─ ADD New Product
  │   │   ├─ Fill Form (Name, Price, Category, Stock, etc.)
  │   │   ├─ Select Supplier
  │   │   ├─ Set Low Stock Alert Level
  │   │   └─ Save Product
  │   │
  │   ├─ EDIT Existing Product
  │   │   ├─ Click "Edit"
  │   │   ├─ Update Details (Price, Stock, Description)
  │   │   └─ Save Changes
  │   │
  │   └─ DELETE Product
  │       ├─ Click "Delete"
  │       ├─ Confirm Deletion
  │       └─ Product Removed
  │
  ├─ Return to Dashboard
  ↓
[TASK 2: MANAGE SUPPLIERS]
  ├─ Click "Suppliers"
  ├─ Can:
  │   ├─ VIEW All Suppliers
  │   ├─ ADD New Supplier
  │   │   ├─ Enter Company Name
  │   │   ├─ Contact Info
  │   │   ├─ Email & Address
  │   │   └─ Save
  │   │
  │   ├─ EDIT Supplier Info
  │   └─ DELETE Old Suppliers
  │
  ├─ Return to Dashboard
  ↓
[TASK 3: INVENTORY MANAGEMENT]
  ├─ Click "Inventory"
  ├─ See Current Stock Levels:
  │   ├─ Product Name
  │   ├─ Quantity Available
  │   └─ Low Stock Warnings
  │
  ├─ If Stock Low:
  │   ├─ Click "Update Stock"
  │   ├─ Add New Quantity
  │   ├─ Select Reason: Restock/Adjustment
  │   └─ Save
  │
  ├─ VIEW Transaction History
  │   ├─ Click "Inventory Logs"
  │   ├─ See All Stock Changes
  │   ├─ Shows What Changed, When, By Whom
  │   └─ Track Every Movement
  │
  ├─ Return to Dashboard
  ↓
[TASK 4: VIEW SALES & ORDERS]
  ├─ Click "Sales"
  ├─ See:
  │   ├─ All Completed Orders
  │   ├─ Invoice Numbers
  │   ├─ Items Purchased
  │   ├─ Total Amount Per Order
  │   ├─ Who Processed Sale
  │   └─ When Sale Happened
  │
  ├─ Can Click Order to See Details
  └─ Return to Dashboard
  ↓
[TASK 5: VIEW REPORTS & ANALYTICS]
  ├─ Click "Reports"
  ├─ See Interactive Dashboard:
  │   │
  │   ├─ CHARTS & GRAPHS:
  │   │   ├─ Top Selling Products
  │   │   │   └─ Bar Chart showing best sellers
  │   │   │
  │   │   ├─ Sales Trend
  │   │   │   └─ Line Chart showing sales over time
  │   │   │
  │   │   └─ Revenue by Category
  │   │
  │   ├─ ALERTS:
  │   │   ├─ Low Stock Items
  │   │   │   └─ Products running out
  │   │   │
  │   │   └─ Critical Alerts
  │   │
  │   ├─ KEY NUMBERS:
  │   │   ├─ Total Sales Amount (Today/Week/Month)
  │   │   ├─ Total Orders
  │   │   ├─ Average Order Value
  │   │   └─ Best Selling Product
  │   │
  │   └─ Can Apply Date Filters
  │       └─ View by Day, Week, Month
  │
  ├─ Use Reports to Make Decisions
  │   ├─ What products to stock more?
  │   ├─ What products are not selling?
  │   ├─ When is peak shopping time?
  │   └─ Is revenue going up or down?
  │
  └─ Return to Dashboard
  ↓
[DAILY SUMMARY]
  ├─ Review all key metrics
  ├─ Check low stock alerts
  ├─ Act on Reports Insights
  └─ Planning for Next Day
  ↓
[LOGOUT]
  └─ End Session
  ↓
END
```

### Daily Administrator Tasks:
- **Morning:** Check low stock alerts, plan for day
- **Throughout Day:** Monitor sales, handle issues
- **Afternoon:** Update inventory if needed
- **Evening:** Review reports, analyze performance

---

## 4️⃣ PRODUCT LIFECYCLE FLOW

### How a product moves through the system

```
PRODUCT CREATION
  ↓
[Step 1: ADD NEW PRODUCT]
  ├─ Admin Creates Product
  ├─ Enters: Name, Price, Category
  ├─ Sets Initial Stock Quantity
  ├─ Assigns Supplier
  └─ Product Added to System ✓
  ↓
[Step 2: PRODUCT AVAILABLE]
  ├─ Product Appears in Store
  ├─ Customers Can See It
  ├─ Can Be Added to Cart
  ├─ Shows Price & Stock
  └─ Ready for Sale
  ↓
[Step 3: SELLING PHASE]
  ├─ Customers Add to Cart
  ├─ Customers Complete Purchase
  ├─ Stock Quantity Decreases by 1
  ├─ Inventory Log Created
  ├─ Can Happen Multiple Times
  └─ Stock Still Available?
      ├─ YES → Continue Selling
      └─ NO → Go to Step 4
  ↓
[Step 4: LOW STOCK ALERT]
  ├─ Stock Falls Below Threshold
  ├─ Warning Appears in Inventory
  ├─ Shows in "Low Stock Items" Report
  ├─ Alert Sent to Admin
  └─ Time to Restock?
      ├─ YES → Go to Step 5
      └─ LATER → Continue
  ↓
[Step 5: RESTOCKING]
  ├─ Admin Orders from Supplier
  ├─ New Items Arrive
  ├─ Admin Updates Stock Quantity
  │   ├─ Add New Items Count
  │   ├─ Mark as "Restock"
  │   └─ Save
  ├─ Stock Increases
  ├─ Inventory Log Updated
  └─ Back to Step 3: Selling Phase
  ↓
[Step 6: PRODUCT DISCONTINUATION]
  ├─ When Product No Longer Needed
  ├─ Admin Can:
  │   ├─ Edit & Mark as Inactive
  │   └─ OR Delete Completely
  ├─ Product Disappears from Store
  └─ Historical Data Preserved
  ↓
END
```

---

## 5️⃣ ORDER / SALES FLOW

### Complete order journey from start to finish

```
CUSTOMER ORDER PROCESS
  ↓
[1. SHOPPING]
  ├─ Customer Browses Products
  ├─ Finds Items They Want
  └─ Adds to Cart: Item Name, Qty, Price
  ↓
[2. CART REVIEW]
  ├─ Customer Views Cart
  ├─ Sees:
  │   ├─ All Selected Items
  │   ├─ Individual Prices
  │   ├─ Quantities
  │   └─ Running Total
  ├─ Can:
  │   ├─ Remove Items
  │   ├─ Change Quantities
  │   └─ Continue Shopping
  ↓
[3. CHECKOUT]
  ├─ Customer Clicks Checkout
  ├─ System Shows Order Summary:
  │   ├─ All Items & Prices
  │   ├─ Total Amount
  │   └─ Confirmation Details
  ├─ Customer Confirms Order
  └─ "Confirm Order" Clicked
  ↓
[4. PROCESSING]
  ├─ System Processes Order
  ├─ For Each Item:
  │   ├─ Reduces Stock by 1
  │   ├─ Creates Inventory Log Entry
  │   └─ Updates "Sold Quantity"
  ├─ Creates Sale Record:
  │   ├─ Generates Invoice Number
  │   ├─ Records Timestamp
  │   ├─ Records Total Amount
  │   └─ Records Who Processed It
  ↓
[5. COMPLETION]
  ├─ Order Successfully Created ✓
  ├─ Customer Sees:
  │   ├─ Success Message
  │   ├─ Invoice Number
  │   └─ Order Confirmation
  ├─ Cart Now Empty
  └─ Customer Receives Invoice
  ↓
[6. ORDER VISIBLE IN SYSTEM]
  ├─ Admin Can See in "Sales" Section
  ├─ Shows:
  │   ├─ What Was Sold
  │   ├─ How Much
  │   ├─ Invoice Number
  │   ├─ When Sold
  │   └─ Who Sold It
  │
  ├─ Inventory Updated
  │   ├─ Stock Quantities Reduced
  │   ├─ Inventory Log Shows Entry
  │   └─ Can Track Stock Changes
  │
  └─ Appears in Reports
      ├─ Included in Sales Summary
      ├─ Counts Toward Revenue
      └─ Part of Analytics
  ↓
END - ORDER COMPLETE
```

---

## 6️⃣ INVENTORY MANAGEMENT FLOW

### How stock is tracked and managed

```
INVENTORY LIFECYCLE
  ↓
[NEW STOCK ARRIVES]
  ├─ Supplier Delivers Items
  ├─ Admin Receives Items
  ├─ Goes to Inventory Section
  ├─ Clicks "Update Stock"
  ├─ Enters:
  │   ├─ Product Name
  │   ├─ New Quantity
  │   └─ Type: "Restock"
  ├─ Clicks Save
  ├─ Stock Quantity Increases
  ├─ Inventory Log Created
  └─ Item Available for Sale
  ↓
[ITEM IS SOLD]
  ├─ Customer Purchases Item
  ├─ Stock Decreased by 1
  ├─ Inventory Log Entry Created
  │   ├─ Records Sale
  │   ├─ Previous Quantity
  │   ├─ New Quantity
  │   └─ Timestamp
  ├─ Can Happen Multiple Times Daily
  └─ Stock Continues to Decrease
  ↓
[STOCK GETS LOW]
  ├─ Quantity Falls Below Threshold
  ├─ System Triggers Warning
  ├─ Warning Shows in:
  │   ├─ Inventory Page
  │   ├─ Reports - "Low Stock Items"
  │   └─ Dashboard Alert
  ├─ Admin Notified
  └─ Time to Reorder?
  ↓
[MANUAL ADJUSTMENT]
  ├─ If Stock Count Wrong
  ├─ Admin Can Adjust Manually
  ├─ Goes to Inventory
  ├─ Updates Quantity
  ├─ Type: "Adjustment"
  ├─ Logs the Change
  └─ Stock Count Corrected
  ↓
[VIEWING HISTORY]
  ├─ Admin Can Check "Inventory Logs"
  ├─ Sees Complete History:
  │   ├─ What Product Changed
  │   ├─ How Much Changed
  │   ├─ Type of Change (Sale/Restock/Adjustment)
  │   ├─ Previous Amount
  │   ├─ New Amount
  │   ├─ When It Happened
  │   └─ Who Did It
  ├─ Can Track Stock Movement
  └─ Catch Discrepancies
  ↓
END
```

---

## 7️⃣ REPORTING & ANALYTICS FLOW

### How managers make data-driven decisions

```
ADMIN NEEDS INSIGHT
  ↓
[1. OPEN REPORTS]
  └─ Click "Reports" in Menu
  ↓
[2. REPORTS DASHBOARD SHOWS]
  │
  ├─ TOP SELLING PRODUCTS
  │   ├─ Shows Products by Popularity
  │   ├─ Bar Chart Display
  │   ├─ Shows How Many Sold
  │   ├─ Shows Revenue Each Generated
  │   └─ Helps: What to Stock More
  │
  ├─ SALES TREND
  │   ├─ Line Chart
  │   ├─ Shows Sales Over Time
  │   ├─ Can See Daily/Weekly/Monthly
  │   └─ Helps: Identify Peak Seasons
  │
  ├─ LOW STOCK ITEMS
  │   ├─ List of Products Running Low
  │   ├─ Current Quantity vs Threshold
  │   ├─ Supplier Info
  │   └─ Helps: Know What to Reorder
  │
  ├─ REVENUE METRICS
  │   ├─ Total Sales Today
  │   ├─ Total Sales This Week
  │   ├─ Total Sales This Month
  │   ├─ Total Sales All Time
  │   └─ Helps: Track Business Growth
  │
  ├─ ORDER STATISTICS
  │   ├─ Number of Orders
  │   ├─ Average Order Value
  │   ├─ Busiest Times
  │   └─ Helps: Staff Planning
  │
  └─ ALERTS & INSIGHTS
      ├─ Out of Stock Items
      ├─ Slow Moving Products
      ├─ Fast Moving Products
      └─ Helps: Business Decisions
  ↓
[3. ADMIN ANALYZES DATA]
  ├─ Looks at Charts & Numbers
  ├─ Asks Questions:
  │   ├─ "Which products sell most?"
  │   ├─ "When do customers shop?"
  │   ├─ "What needs restocking?"
  │   ├─ "What's not selling?"
  │   └─ "Is revenue growing?"
  ↓
[4. MAKE DECISIONS]
  ├─ Based on Data:
  ├─ Decision Examples:
  │   ├─ "Need to stock more Laptops"
  │   ├─ "Stop ordering Slow Items"
  │   ├─ "Increase staff on Saturdays"
  │   ├─ "Discounts on Slow Products"
  │   └─ "Focus on Top Categories"
  │
  └─ Update Strategy
  ↓
[5. TAKE ACTION]
  ├─ Update Product Stock
  ├─ Adjust Supplier Orders
  ├─ Change Product Prices if Needed
  ├─ Promote Best Sellers
  ├─ Plan Marketing
  └─ Improve Operations
  ↓
END - DATA-DRIVEN DECISION MADE
```

---

## Summary Table: User Roles & Actions

| User Type | Can View | Can Add | Can Edit | Can Delete |
|-----------|----------|---------|----------|-----------|
| **Customer** | Products, Cart, Their Orders | To Cart | - | From Cart |
| **Staff** | Products, Inventory, Sales, Reports | - | - | - |
| **Admin** | Everything | Products, Suppliers | Products, Suppliers, Inventory | Products, Suppliers |

---

## Key Interactions Summary

### 🛍️ **Shopping Process:**
Browse → Add to Cart → Review → Checkout → Pay → Invoice

### 📦 **Inventory Process:**
Add Stock → Sell Items → Monitor Levels → Alert → Restock → Repeat

### 📊 **Reporting Process:**
Collect Data → Generate Reports → Analyze → Make Decisions → Implement Changes

### 🏪 **Store Management Process:**
Plan → Stock Products → Sell → Track → Report → Improve

---

**These flows help everyone understand their role and what to do next!**

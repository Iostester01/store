# DepartmentalStore - Use Cases & Scenarios

## What Are Use Cases?

**Use cases** are real-world situations and problems that the system solves. They show **WHY** someone would use this system and **HOW** it helps them.

---

## 📱 USE CASE 1: New Customer Wants to Buy Products

### **Scenario:**
Sarah wants to buy a laptop and other electronics. She's never used this store before.

### **Problem Without This System:**
- Has to visit store physically
- Might not know stock availability
- Long checkout process
- Hard to track what she bought

### **Solution With DepartmentalStore:**

**Timeline:**

1. **Sarah discovers the store**
   - Opens the DepartmentalStore website
   - No account yet, so clicks "Sign Up"

2. **Creates account** (takes 2 minutes)
   - Enters name: "Sarah"
   - Email: "sarah@email.com"
   - Password setup
   - Account created instantly

3. **Browses products** (takes 5 minutes)
   - Clicks "Products" menu
   - Sees list of all electronics
   - Sees prices, descriptions, and stock levels
   - Finds "Dell XPS 13 Laptop" - $999.99 - In Stock ✓

4. **Adds to cart** (takes 1 minute)
   - Clicks "Add to Cart"
   - Continues shopping
   - Adds mouse, keyboard, etc.

5. **Reviews cart** (takes 2 minutes)
   - Sees all items
   - Checks total price: $1,250
   - Everything looks good

6. **Checks out** (takes 1 minute)
   - Clicks "Checkout"
   - Reviews order one more time
   - Clicks "Confirm Order"
   - **Order Complete!**

7. **Gets confirmation**
   - Receives Invoice Number: **INV-2024-0150**
   - Can save or print this

### **Benefits for Sarah:**
✅ Fast online shopping (no visiting store)  
✅ Knew items were in stock before buying  
✅ Clear pricing and details  
✅ Quick checkout process  
✅ Has invoice for proof of purchase  

### **Benefits for Store:**
✅ One more customer served  
✅ One sale recorded  
✅ Inventory automatically updated  
✅ Can track what's popular  

---

## 💼 USE CASE 2: Store Manager Needs to Track Inventory

### **Scenario:**
John is the store manager. He needs to know:
- What products are in stock?
- What's running low?
- What should he reorder?

### **Problem Without This System:**
- Manual counting of items
- Hand-writing notes
- Easy to make mistakes
- Hard to track history
- Difficult to remember what sold

### **Solution With DepartmentalStore:**

**Timeline:**

1. **Morning - Inventory Check** (takes 5 minutes)
   - Opens system and logs in
   - Clicks "Inventory"
   - Sees table with all products:
     - Laptop: 5 units (LOW - Alert shows!)
     - Mouse: 20 units ✓
     - Keyboard: 8 units ✓
     - Monitor: 2 units (VERY LOW!)

2. **Identifies Low Stock**
   - Red warning shows for:
     - Laptops (5 units, threshold is 5)
     - Monitors (2 units, threshold is 5)
   - These need restocking!

3. **Orders from Supplier**
   - Calls supplier: "TechSupply Inc."
   - Orders 20 more laptops
   - Orders 15 more monitors
   - Supplier confirms delivery today

4. **Receives Shipment**
   - New items arrive
   - John counts: 20 laptops + 15 monitors
   - Goes to Inventory page
   - Updates Stock:
     - Laptops: 5 → 25
     - Monitors: 2 → 17
   - Marks as "Restock"
   - Saves changes

5. **Tracks Everything**
   - Goes to "Inventory Logs"
   - Sees complete history:
     - Yesterday: Sold 5 laptops
     - Yesterday: Sold 3 monitors
     - Today: Received 20 laptops
     - Today: Received 15 monitors
   - Perfect record!

6. **Evening - Review**
   - Opens Reports
   - Sees what sold today
   - Sees current stock of everything
   - Compares to yesterday
   - Plans for tomorrow

### **Benefits for John:**
✅ Quick view of all inventory  
✅ Automatic warnings for low stock  
✅ Doesn't have to manually count  
✅ Knows exactly what to reorder  
✅ Has complete history of all changes  
✅ Can prevent running out of stock  

### **Benefits for Store:**
✅ Never out of stock on popular items  
✅ Accurate inventory numbers  
✅ Data for better planning  
✅ Reduced waste  

---

## 👨‍💼 USE CASE 3: Sales Staff Helps Customer Make a Purchase

### **Scenario:**
Ali works at the store. A customer wants to buy products and needs help.

### **Problem Without This System:**
- Staff has to know prices from memory
- Doesn't know exact stock
- Manual receipt creation
- Hard to track sales

### **Solution With DepartmentalStore:**

**Timeline:**

1. **Customer arrives** - wants a laptop
   - Ali greets customer
   - Asks: "What are you looking for?"

2. **Ali helps search** (takes 2 minutes)
   - Opens Products page on system
   - Searches for "Laptop"
   - Shows customer options:
     - Dell XPS 13: $999.99 (In Stock: 25) ✓
     - HP Pavilion: $799.99 (In Stock: 18) ✓
     - Lenovo ThinkPad: $1,199.99 (In Stock: 10) ✓

3. **Customer chooses**
   - "I want the Dell XPS 13"
   - Also wants: Mouse ($25), USB Cable ($10)

4. **Ali adds to cart**
   - Clicks "Add to Cart" for each item
   - Dell XPS 13: $999.99 ✓
   - Mouse: $25 ✓
   - USB Cable: $10 ✓

5. **Calculate total** (shown automatically)
   - Laptop: $999.99
   - Mouse: $25.00
   - Cable: $10.00
   - **Total: $1,034.99**

6. **Process checkout**
   - Ali clicks "Checkout"
   - System shows summary
   - Customer confirms
   - Ali clicks "Confirm Order"
   - **Order Complete!**

7. **Get Receipt**
   - Invoice Number: **INV-2024-0151**
   - Ali writes this down for customer
   - Or prints receipt

8. **Everything Updated**
   - Stock reduced:
     - Laptops: 25 → 24
     - Mice: 20 → 19
     - Cables: 50 → 49
   - Sale recorded in system
   - Inventory log updated

### **Benefits for Ali:**
✅ Easy product lookup  
✅ Shows correct prices  
✅ Automatic calculation  
✅ No manual receipt writing  
✅ Quick checkout (customer happy!)  

### **Benefits for Customer:**
✅ Staff helped quickly  
✅ Clear pricing  
✅ Official invoice/receipt  
✅ Feels professional  

### **Benefits for Store:**
✅ One more sale recorded  
✅ 3 items sold tracked  
✅ Inventory updated correctly  
✅ Data for reports  

---

## 📊 USE CASE 4: Manager Generates Sales Report

### **Scenario:**
Fatima is the business owner. She wants to know:
- How much money did we make this week?
- What products are selling best?
- What's not selling?
- Should we make any changes?

### **Problem Without This System:**
- Manual calculation of sales
- No way to see trends
- Hard to find best sellers
- Guessing about what to stock
- No data for decisions

### **Solution With DepartmentalStore:**

**Timeline:**

1. **Opens Reports Dashboard** (takes 1 second)
   - Clicks "Reports" menu
   - Entire dashboard loads with all data

2. **Sees Key Metrics**
   - **Total Sales This Week:** $15,400
   - **Total Orders:** 47
   - **Average Order Value:** $327
   - **Products Sold:** 156 items

3. **Views Top Selling Products** (Bar Chart)
   - Rank 1: Laptop - 28 sold, $27,000 revenue
   - Rank 2: Monitor - 35 sold, $5,250 revenue
   - Rank 3: Mouse - 52 sold, $1,300 revenue
   - Rank 4: Keyboard - 41 sold, $2,050 revenue

4. **Checks Low Stock Items**
   - Sees which items are running low:
     - Laptops: 2 left (need 20 more!)
     - Monitors: 3 left (need 10 more!)
     - USB Cables: 5 left (need restocking)

5. **Analyzes Sales Trend** (Line Chart)
   - Monday: $2,100
   - Tuesday: $2,300
   - Wednesday: $1,900
   - Thursday: $3,200 ⬆️ (busier)
   - Friday: $3,800 ⬆️ (busiest)
   - Saturday: $2,100
   - Sunday: $0 (closed)

6. **Makes Business Decisions**
   - Decision 1: "Order more laptops - we're selling out!"
     - Contacts supplier immediately
   
   - Decision 2: "Sales peak on Thurs-Fri"
     - Plan to have more staff Thurs-Fri
     - Have more inventory ready
   
   - Decision 3: "USB Cables are popular"
     - Stock more varieties
     - Higher profit item?
   
   - Decision 4: "Monitors selling well"
     - Increase monitor stock
     - Maybe promote monitor bundles

7. **Takes Action**
   - Updates inventory orders
   - Hires temporary staff for busy days
   - Plans marketing for slow days
   - Negotiates better prices with suppliers
   - Plans new product bundle: "Laptop + Mouse + Cable"

### **Benefits for Fatima:**
✅ Clear picture of business  
✅ Data-driven decisions  
✅ Knows what's popular  
✅ Knows when to hire help  
✅ Increases profit by smart planning  
✅ Prevents running out of stock  

### **Benefits for Store:**
✅ Better business decisions  
✅ More efficient operations  
✅ Happier customers (products in stock)  
✅ Higher revenue  
✅ Competitive advantage  

---

## ⚠️ USE CASE 5: Inventory Problem Detection

### **Scenario:**
The manager notices inventory numbers don't match physical count.

### **Problem Without This System:**
- Only notices when completely out
- Has to count everything manually
- Don't know when discrepancy happened
- Can't trace where items went
- Lost products = lost money

### **Solution With DepartmentalStore:**

**Timeline:**

1. **Physical Count Shows Discrepancy**
   - System shows: 10 laptops in stock
   - Physical count: Only 8 laptops
   - 2 laptops missing!

2. **Manager Investigates**
   - Goes to "Inventory Logs"
   - Traces all laptop movements:
     - Monday: +20 (restock received)
     - Tuesday: -2 (sold)
     - Tuesday: -2 (sold)
     - Tuesday: -3 (sold)
     - Wednesday: -2 (sold)
     - Wednesday: -1 (sold)
     - Today: Should have 10 ✓ (math checks out)

3. **Finds the Issue**
   - Sees yesterday's count
   - Goes to warehouse
   - Finds 2 broken laptops
   - Never recorded as "adjustment"

4. **Fixes the Problem**
   - Goes to Inventory page
   - Updates: 10 → 8 laptops
   - Type: "Adjustment"
   - Reason: "Found 2 broken units"
   - Saves changes

5. **Now Has Accurate Data**
   - System shows correct number: 8
   - Has record of what happened
   - Can prevent future breakage
   - Manager knows what happened

### **Benefits:**
✅ Caught the problem  
✅ Knows exactly what happened  
✅ Fixed the issue quickly  
✅ Has historical record  
✅ Can prevent similar issues  

---

## 🆕 USE CASE 6: Adding a New Supplier

### **Scenario:**
Manager wants to add a new supplier for electronics.

### **Problem Without This System:**
- What's the supplier's info?
- How do we contact them?
- Which products do they supply?
- No organized way to track

### **Solution With DepartmentalStore:**

**Timeline:**

1. **New Supplier Found**
   - Manager: "I found a new laptop supplier!"
   - Name: "GlobalTech Supplies"
   - Email: contact@globaltech.com
   - Phone: +1-800-555-0999
   - Address: 456 Commerce St, Tech City

2. **Add to System** (takes 2 minutes)
   - Goes to "Suppliers" page
   - Clicks "Add Supplier"
   - Fills form:
     - Name: GlobalTech Supplies
     - Email: contact@globaltech.com
     - Contact: +1-800-555-0999
     - Address: 456 Commerce St, Tech City
   - Clicks "Save"

3. **Supplier Now in System**
   - Can now use this supplier when:
     - Creating products
     - Updating products
     - Ordering inventory

4. **Assigns Products**
   - Manager adds products from this supplier
   - "Dell Laptop from GlobalTech"
   - "HP Monitor from GlobalTech"
   - Can track which supplier provides what

5. **Easy Reference**
   - If need to reorder, can look up supplier info
   - Fast contact with supplier
   - Complete record of all suppliers

### **Benefits:**
✅ Organized supplier database  
✅ Quick access to contact info  
✅ Knows which supplier provides what  
✅ Easy to switch suppliers if needed  

---

## Summary: Why Use DepartmentalStore?

### **For Customers:**
✅ Easy online shopping  
✅ Know products are in stock  
✅ Quick checkout  
✅ Official receipts  

### **For Staff:**
✅ Quick product lookup  
✅ Easy checkout process  
✅ Clear stock levels  
✅ Professional service  

### **For Managers:**
✅ Real-time inventory tracking  
✅ Sales reports & analytics  
✅ Data-driven decisions  
✅ Prevent stockouts  
✅ Track everything  

### **For Business:**
✅ Increased sales  
✅ Happy customers  
✅ Efficient operations  
✅ Better profit margins  
✅ Competitive advantage  

---

## Real Impact Example

### **Before DepartmentalStore:**
- 2 hours lost per day searching for product info
- 5-10 items out of stock each week (lost sales)
- Manual calculation of sales takes 2 hours
- No data for business decisions
- Inventory never accurate
- **Monthly Loss: ~$2,000 from inefficiency**

### **After DepartmentalStore:**
- 15 minutes per day for inventory (auto-tracked)
- 0 items out of stock (real-time alerts)
- Sales report instant (automatic)
- Data helps make smart decisions
- Inventory always accurate
- **Monthly Gain: ~$3,000 from efficiency + ~$2,000 from sales**

**Result: +$5,000/month improvement!**

---

**These use cases show the real value of DepartmentalStore for everyone involved!**

const Product = require('../models/Product');
const InventoryLog = require('../models/InventoryLog');
const Sale = require('../models/Sale');

const generateInvoiceNumber = () => {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const timePart = `${now.getHours()}${now.getMinutes()}${now.getSeconds()}`;
  return `INV-${datePart}-${timePart}-${Math.floor(Math.random() * 1000)}`;
};

exports.createSale = async (req, res) => {
  const { items } = req.body;

  try {
    // Load all products involved in the sale
    const productIds = items.map((item) => item.productId);
    const products = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(products.map((p) => [String(p._id), p]));

    // Validate stock and compute totals
    let totalAmount = 0;
    const saleItems = [];

    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product) {
        return res.status(404).json({ message: 'One or more products not found' });
      }

      const quantity = Number(item.quantity);
      const priceAtSale = Number(item.price);
      if (product.stockQuantity < quantity) {
        return res.status(400).json({
          message: `Insufficient stock for product "${product.name}"`,
          errors: [
            {
              field: 'stockQuantity',
              message: `Available: ${product.stockQuantity}, requested: ${quantity}`
            }
          ]
        });
      }

      const lineTotal = quantity * priceAtSale;
      totalAmount += lineTotal;

      saleItems.push({
        product: product._id,
        quantity,
        priceAtSale,
        lineTotal
      });
    }

    // Apply stock changes and create inventory logs
    for (const item of items) {
      const product = productMap.get(item.productId);
      const quantity = Number(item.quantity);
      const previousStock = product.stockQuantity;
      const newStock = previousStock - quantity;

      product.stockQuantity = newStock;
      await product.save();

      await InventoryLog.create({
        product: product._id,
        change: -quantity,
        type: 'sale',
        previousStock,
        newStock,
        performedBy: req.user?.userId
      });
    }

    const invoiceNumber = generateInvoiceNumber();

    const sale = await Sale.create({
      items: saleItems,
      totalAmount,
      processedBy: req.user.userId,
      invoiceNumber
    });

    res.status(201).json({
      message: 'Sale processed successfully',
      sale: {
        id: sale._id,
        invoiceNumber: sale.invoiceNumber,
        totalAmount: sale.totalAmount,
        createdAt: sale.createdAt,
        items: sale.items
      },
      // Placeholder for further PDF generation logic
      invoiceUrl: null
    });
  } catch (error) {
    console.error('Create sale error:', error);
    res.status(500).json({ message: 'Failed to process sale' });
  }
};



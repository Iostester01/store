const Product = require('../models/Product');
const InventoryLog = require('../models/InventoryLog');

const withAlertFlag = (product) => {
  const obj = product.toObject();
  obj.isLowStock = obj.stockQuantity <= (obj.lowStockThreshold ?? 0);
  return obj;
};

exports.getInventory = async (req, res) => {
  try {
    const products = await Product.find().sort({ name: 1 });
    const items = products.map(withAlertFlag);
    const lowStockCount = items.filter((item) => item.isLowStock).length;

    res.json({
      items,
      lowStockCount
    });
  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json({ message: 'Failed to fetch inventory' });
  }
};

exports.adjustStock = async (req, res) => {
  const { productId, quantity, type } = req.body;
  const normalizedType = type || 'adjustment';
  const delta = normalizedType === 'sale' ? -Math.abs(quantity) : Math.abs(quantity);

  try {
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const previousStock = product.stockQuantity;
    const newStock = previousStock + delta;

    if (newStock < 0) {
      return res.status(400).json({ message: 'Insufficient stock for this operation' });
    }

    product.stockQuantity = newStock;
    await product.save();

    await InventoryLog.create({
      product: product._id,
      change: delta,
      type: normalizedType,
      previousStock,
      newStock,
      performedBy: req.user?.userId
    });

    const item = withAlertFlag(product);

    res.json({
      item,
      message: 'Stock updated successfully'
    });
  } catch (error) {
    console.error('Adjust stock error:', error);
    res.status(500).json({ message: 'Failed to update stock' });
  }
};

exports.updateThreshold = async (req, res) => {
  const { productId, lowStockThreshold } = req.body;

  try {
    const product = await Product.findByIdAndUpdate(
      productId,
      { lowStockThreshold },
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const item = withAlertFlag(product);

    res.json({
      item,
      message: 'Threshold updated successfully'
    });
  } catch (error) {
    console.error('Update threshold error:', error);
    res.status(500).json({ message: 'Failed to update threshold' });
  }
};



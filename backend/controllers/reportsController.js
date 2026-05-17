const Sale = require('../models/Sale');
const Product = require('../models/Product');

const getStartOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const getEndOfDay = (date = new Date()) => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

exports.getSummary = async (req, res) => {
  const todayStart = getStartOfDay();
  const todayEnd = getEndOfDay();

  try {
    // Daily sales totals
    const dailySalesAgg = await Sale.aggregate([
      {
        $match: {
          createdAt: {
            $gte: todayStart,
            $lte: todayEnd
          }
        }
      },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$totalAmount' },
          totalOrders: { $sum: 1 }
        }
      }
    ]);

    const dailySales = dailySalesAgg[0] || {
      totalAmount: 0,
      totalOrders: 0
    };

    // Top-selling products (all-time for now)
    const topProductsAgg = await Sale.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.lineTotal' }
        }
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 5 }
    ]);

    const productIds = topProductsAgg.map((p) => p._id);
    const products = await Product.find({ _id: { $in: productIds } }).select('name category');
    const productMap = new Map(products.map((p) => [String(p._id), p]));

    const topProducts = topProductsAgg.map((entry) => {
      const prod = productMap.get(String(entry._id));
      return {
        productId: entry._id,
        name: prod?.name || 'Unknown product',
        category: prod?.category || '',
        totalQuantity: entry.totalQuantity,
        totalRevenue: entry.totalRevenue
      };
    });

    // Low-stock products
    const lowStockProducts = await Product.find({
      $expr: { $lte: ['$stockQuantity', '$lowStockThreshold'] }
    })
      .select('name category stockQuantity lowStockThreshold')
      .sort({ stockQuantity: 1 });

    res.json({
      dailySales,
      topProducts,
      lowStockProducts
    });
  } catch (error) {
    console.error('Reports summary error:', error);
    res.status(500).json({ message: 'Failed to generate reports' });
  }
};



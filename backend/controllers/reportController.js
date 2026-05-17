const Sale = require('../models/Sale');
const Product = require('../models/Product');

const getDayBounds = (date = new Date()) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return { start, end };
};

exports.getSummaryReport = async (req, res) => {
  try {
    const { start, end } = getDayBounds();

    // Daily sales (today)
    const dailySalesAgg = await Sale.aggregate([
      {
        $match: {
          createdAt: { $gte: start, $lte: end }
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

    const dailySales = dailySalesAgg[0] || { totalAmount: 0, totalOrders: 0 };

    // Top 5 selling products (all time based on Sale items)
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
      { $limit: 5 },
      {
        $lookup: {
          from: 'products',
          localField: '_id',
          foreignField: '_id',
          as: 'product'
        }
      },
      { $unwind: '$product' },
      {
        $project: {
          _id: 0,
          productId: '$product._id',
          name: '$product.name',
          category: '$product.category',
          totalQuantity: 1,
          totalRevenue: 1
        }
      }
    ]);

    // Low stock products
    const lowStockProducts = await Product.find({
      $expr: { $lte: ['$stockQuantity', '$lowStockThreshold'] }
    })
      .select('name category stockQuantity lowStockThreshold')
      .sort({ stockQuantity: 1 })
      .limit(20)
      .lean();

    res.json({
      dailySales: {
        totalAmount: dailySales.totalAmount,
        totalOrders: dailySales.totalOrders
      },
      topProducts: topProductsAgg,
      lowStockProducts,
      // Placeholders for export functionality
      exports: {
        csvUrl: null,
        pdfUrl: null
      }
    });
  } catch (error) {
    console.error('Get summary report error:', error);
    res.status(500).json({ message: 'Failed to generate report' });
  }
};



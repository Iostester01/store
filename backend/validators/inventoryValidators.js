const { body } = require('express-validator');

exports.adjustStockValidation = [
  body('productId').isMongoId().withMessage('Valid productId is required'),
  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
  body('type')
    .optional()
    .isIn(['sale', 'restock', 'adjustment'])
    .withMessage('Type must be sale, restock, or adjustment')
];

exports.updateThresholdValidation = [
  body('productId').isMongoId().withMessage('Valid productId is required'),
  body('lowStockThreshold')
    .notEmpty()
    .withMessage('Threshold is required')
    .isInt({ min: 0 })
    .withMessage('Threshold must be a non-negative integer')
];



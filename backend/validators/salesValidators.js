const { body } = require('express-validator');

exports.createSaleValidation = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('Items array is required and must contain at least one item'),
  body('items.*.productId').isMongoId().withMessage('Each item must have a valid productId'),
  body('items.*.quantity')
    .notEmpty()
    .withMessage('Quantity is required for each item')
    .isInt({ min: 1 })
    .withMessage('Quantity must be at least 1'),
  body('items.*.price')
    .notEmpty()
    .withMessage('Price is required for each item')
    .isFloat({ min: 0 })
    .withMessage('Price must be a non-negative number')
];



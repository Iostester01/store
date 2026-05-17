const { body, param } = require('express-validator');

const productFields = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('price').notEmpty().withMessage('Price is required').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').trim().notEmpty().withMessage('Category is required').isLength({ max: 50 }),
  body('stockQuantity')
    .notEmpty()
    .withMessage('Stock quantity is required')
    .isInt({ min: 0 })
    .withMessage('Stock quantity must be a non-negative integer'),
  body('description').optional().trim().isLength({ max: 500 }).withMessage('Description must be under 500 characters'),
  body('supplier').isMongoId().withMessage('Valid supplier is required')
];

exports.createProductValidation = productFields;

exports.updateProductValidation = [
  param('id').isMongoId().withMessage('Invalid product ID'),
  ...productFields
];

exports.productIdValidation = [param('id').isMongoId().withMessage('Invalid product ID')];

exports.deleteProductValidation = [param('id').isMongoId().withMessage('Invalid product ID')];


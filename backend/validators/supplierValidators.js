const { body, param } = require('express-validator');

const baseSupplierValidation = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('contact').optional().trim().isLength({ max: 50 }),
  body('email').optional().trim().isEmail().withMessage('Email must be valid').isLength({ max: 100 }),
  body('address').optional().trim().isLength({ max: 200 })
];

exports.createSupplierValidation = baseSupplierValidation;

exports.updateSupplierValidation = [
  param('id').isMongoId().withMessage('Invalid supplier ID'),
  ...baseSupplierValidation
];

exports.supplierIdValidation = [param('id').isMongoId().withMessage('Invalid supplier ID')];



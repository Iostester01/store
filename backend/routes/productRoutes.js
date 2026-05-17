const express = require('express');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const {
  createProductValidation,
  updateProductValidation,
  deleteProductValidation,
  productIdValidation
} = require('../validators/productValidators');
const validateRequest = require('../middleware/validateRequest');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.route('/').get(getProducts).post(authorizeRoles('Admin'), createProductValidation, validateRequest, createProduct);

router
  .route('/:id')
  .get(productIdValidation, validateRequest, getProductById)
  .put(authorizeRoles('Admin'), updateProductValidation, validateRequest, updateProduct)
  .delete(authorizeRoles('Admin'), deleteProductValidation, validateRequest, deleteProduct);

module.exports = router;



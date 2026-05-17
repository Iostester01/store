const express = require('express');
const {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier
} = require('../controllers/supplierController');
const {
  createSupplierValidation,
  updateSupplierValidation,
  supplierIdValidation
} = require('../validators/supplierValidators');
const validateRequest = require('../middleware/validateRequest');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router
  .route('/')
  .get(getSuppliers)
  .post(authorizeRoles('Admin'), createSupplierValidation, validateRequest, createSupplier);

router
  .route('/:id')
  .put(authorizeRoles('Admin'), updateSupplierValidation, validateRequest, updateSupplier)
  .delete(authorizeRoles('Admin'), supplierIdValidation, validateRequest, deleteSupplier);

module.exports = router;



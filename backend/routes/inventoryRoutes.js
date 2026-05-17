const express = require('express');
const { getInventory, adjustStock, updateThreshold } = require('../controllers/inventoryController');
const {
  adjustStockValidation,
  updateThresholdValidation
} = require('../validators/inventoryValidators');
const validateRequest = require('../middleware/validateRequest');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/', getInventory);

router.post('/', authorizeRoles('Admin', 'Staff'), adjustStockValidation, validateRequest, adjustStock);

router.put('/', authorizeRoles('Admin'), updateThresholdValidation, validateRequest, updateThreshold);

module.exports = router;



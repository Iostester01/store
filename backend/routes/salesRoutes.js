const express = require('express');
const { createSale } = require('../controllers/salesController');
const { createSaleValidation } = require('../validators/salesValidators');
const validateRequest = require('../middleware/validateRequest');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.post('/', authorizeRoles('Admin', 'Staff'), createSaleValidation, validateRequest, createSale);

module.exports = router;



const express = require('express');
const { getSummary } = require('../controllers/reportsController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

// Allow both Admin and Staff to view reports
router.get('/', authorizeRoles('Admin', 'Staff'), getSummary);

module.exports = router;



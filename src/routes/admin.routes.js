const express = require('express');
const router = express.Router();
const adminController = require('../controllers/admin.controller');
const { authenticateAdmin } = require('../middleware/admin.middleware');

// Public
router.post('/admin/login', adminController.login);

// Protected (Admin only)
router.get('/admin/dashboard', authenticateAdmin, adminController.getDashboardStats);

module.exports = router;

const express = require('express');
const router = express.Router();
const wishesController = require('../controllers/wishes.controller');
const { authenticateGuest } = require('../middleware/auth.middleware');
const { authenticateAdmin } = require('../middleware/admin.middleware');

// Public (Requires guest token)
router.get('/wishes', authenticateGuest, wishesController.getAllWishes);

// Admin Protected
router.post('/wishes', authenticateAdmin, wishesController.createWish);
router.put('/wishes/:id', authenticateAdmin, wishesController.updateWish);
router.delete('/wishes/:id', authenticateAdmin, wishesController.deleteWish);

module.exports = router;

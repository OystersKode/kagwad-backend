const express = require('express');
const router = express.Router();
const likesController = require('../controllers/likes.controller');
const { authenticateGuest } = require('../middleware/auth.middleware');

router.post('/likes', authenticateGuest, likesController.toggleLike);

module.exports = router;

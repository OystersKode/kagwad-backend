const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activity.controller');
const { authenticateGuest } = require('../middleware/auth.middleware');

router.post('/activity', authenticateGuest, activityController.logActivity);

module.exports = router;

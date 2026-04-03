const express = require('express');
const router = express.Router();
const newsController = require('../controllers/news.controller');
const { authenticateGuest } = require('../middleware/auth.middleware');

// Public route but requires guest token for tracking likes/activity later. 
// Can be public if specified, but better to keep it restricted with guess token. 
router.get('/news', authenticateGuest, newsController.getAllNews);
router.get('/news/:id', authenticateGuest, newsController.getNewsDetail);

module.exports = router;

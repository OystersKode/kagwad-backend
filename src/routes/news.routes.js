const express = require('express');
const router = express.Router();
const newsController = require('../controllers/news.controller');
const { authenticateGuest } = require('../middleware/auth.middleware');
const { authenticateAdmin } = require('../middleware/admin.middleware');

// Public (Requires guest token)
router.get('/news', authenticateGuest, newsController.getAllNews);
router.get('/news/:id', authenticateGuest, newsController.getNewsDetail);

// Admin Protected
router.post('/news', authenticateAdmin, newsController.createNews);
router.post('/news/upload-image', authenticateAdmin, newsController.uploadImage);
router.put('/news/:id', authenticateAdmin, newsController.updateNews);
router.delete('/news/:id', authenticateAdmin, newsController.deleteNews);

module.exports = router;

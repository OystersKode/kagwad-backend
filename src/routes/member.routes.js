const express = require('express');
const router = express.Router();
const memberController = require('../controllers/member.controller');
const { authenticateAdmin } = require('../middleware/admin.middleware');

// Public (For users to submit requests)
router.post('/member-request', memberController.submitRequest);

// Admin Protected
router.get('/member-requests', authenticateAdmin, memberController.getAllRequests);
router.put('/member-request/:id', authenticateAdmin, memberController.updateRequestStatus);

module.exports = router;

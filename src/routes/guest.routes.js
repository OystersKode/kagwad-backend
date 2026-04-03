const express = require('express');
const router = express.Router();
const guestController = require('../controllers/guest.controller');

router.post('/guest-session', guestController.createGuestSession);

module.exports = router;

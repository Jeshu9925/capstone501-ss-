const express = require('express');
const router = express.Router();
const { createSport, getSports } = require('../controllers/sportController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, admin, createSport).get(protect, getSports);

module.exports = router;
const express = require('express');
const router = express.Router();
const {
  createSession,
  getAvailableSessions,
  getSessionDetails,
  getMyCreatedSessions,
  getMyJoinedSessions,
  joinSession,
  cancelSession,
  getSessionReports,
} = require('../controllers/sessionController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, createSession).get(protect, getAvailableSessions);
router.get('/my-created', protect, getMyCreatedSessions);
router.get('/my-joined', protect, getMyJoinedSessions);
router.get('/reports', protect, admin, getSessionReports);
router.route('/:id').get(protect, getSessionDetails);
router.put('/:id/join', protect, joinSession);
router.put('/:id/cancel', protect, cancelSession);

module.exports = router;
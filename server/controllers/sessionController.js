const asyncHandler = require('express-async-handler');
const Session = require('../models/Session');
const Sport = require('../models/Sport');

// @desc    Create new session
// @route   POST /api/sessions
// @access  Private
const createSession = asyncHandler(async (req, res) => {
  let { sport, venue, date, time, neededPlayers } = req.body;
  if (!sport || !venue || !date || !time) {
    res.status(400);
    throw new Error('Please add all fields');
  }

  // If sport is sent as a name (string that's not an ObjectId), find or create it
  const mongoose = require('mongoose');
  if (!mongoose.Types.ObjectId.isValid(sport)) {
    // treat sport as a name
    const sportName = String(sport).trim();
    if (!sportName) {
      res.status(400);
      throw new Error('Invalid sport');
    }
    // find existing sport by name (case-insensitive)
    let existing = await Sport.findOne({ name: { $regex: `^${sportName}$`, $options: 'i' } });
    if (existing) {
      sport = existing._id;
    } else {
      const created = await Sport.create({ name: sportName, createdBy: req.user ? req.user._id : null });
      sport = created._id;
    }
  }

  const session = await Session.create({
    sport,
    venue,
    date,
    time,
    neededPlayers,
    createdBy: req.user.id,
    joinedPlayers: [req.user.id], // Creator automatically joins
  });
  res.status(201).json(session);
});

// @desc    Get available sessions
// @route   GET /api/sessions
// @access  Private
const getAvailableSessions = asyncHandler(async (req, res) => {
  const sessions = await Session.find({ date: { $gte: new Date() }, status: 'scheduled' })
    .populate('sport', 'name')
    .populate('createdBy', 'name')
    .sort({ date: 'asc' });
  res.status(200).json(sessions);
});

// @desc    Get single session details
// @route   GET /api/sessions/:id
// @access  Private
const getSessionDetails = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id)
    .populate('sport', 'name')
    .populate('createdBy', 'name')
    .populate('joinedPlayers', 'name email');
  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }
  res.status(200).json(session);
});

// @desc    Get my created sessions
// @route   GET /api/sessions/my-created
// @access  Private
const getMyCreatedSessions = asyncHandler(async (req, res) => {
    const sessions = await Session.find({ createdBy: req.user.id })
      .populate('sport', 'name')
      .sort({ createdAt: 'desc' });
    res.status(200).json(sessions);
});

// @desc    Get my joined sessions
// @route   GET /api/sessions/my-joined
// @access  Private
const getMyJoinedSessions = asyncHandler(async (req, res) => {
    const sessions = await Session.find({ joinedPlayers: req.user.id })
      .populate('sport', 'name')
      .populate('createdBy', 'name')
      .sort({ date: 'desc' });
    res.status(200).json(sessions);
});

// @desc    Join a session
// @route   PUT /api/sessions/:id/join
// @access  Private
const joinSession = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id);
  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }
  if (session.joinedPlayers.includes(req.user.id)) {
    res.status(400);
    throw new Error('You have already joined this session');
  }
  session.joinedPlayers.push(req.user.id);
  await session.save();
  res.status(200).json(session);
});

// @desc    Cancel a session
// @route   PUT /api/sessions/:id/cancel
// @access  Private
const cancelSession = asyncHandler(async (req, res) => {
  const { reason } = req.body;
  const session = await Session.findById(req.params.id);
  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }
  if (session.createdBy.toString() !== req.user.id) {
    res.status(401);
    throw new Error('User not authorized to cancel this session');
  }
  session.status = 'cancelled';
  session.cancellationReason = reason || 'No reason provided.';
  await session.save();
  res.status(200).json(session);
});

// @desc    Get session reports (for admin)
// @route   GET /api/sessions/reports
// @access  Private/Admin
const getSessionReports = asyncHandler(async (req, res) => {
  const sessions = await Session.find({}) // Get all sessions for reports
    .populate('sport', 'name')
    .populate('createdBy', 'name')
    .populate('joinedPlayers', 'name')
    .sort({ date: 'desc' });
  res.status(200).json(sessions);
});

module.exports = {
  createSession,
  getAvailableSessions,
  getSessionDetails,
  getMyCreatedSessions,
  getMyJoinedSessions,
  joinSession,
  cancelSession,
  getSessionReports,
};
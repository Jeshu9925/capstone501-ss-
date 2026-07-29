const asyncHandler = require('express-async-handler');
const Sport = require('../models/Sport');

// @desc    Create new sport
// @route   POST /api/sports
// @access  Private/Admin
const createSport = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) {
    res.status(400);
    throw new Error('Please add a sport name');
  }
  const sport = await Sport.create({
    name,
    createdBy: req.user.id,
  });
  res.status(201).json(sport);
});

// @desc    Get all sports
// @route   GET /api/sports
// @access  Private
const getSports = asyncHandler(async (req, res) => {
  const sports = await Sport.find();
  res.status(200).json(sports);
});

module.exports = { createSport, getSports };
const asyncHandler = require('express-async-handler');
const Sport = require('../models/Sport');

// Create new sport (admin)
const createSport = asyncHandler(async (req, res) => {
  const { name } = req.body;
  if (!name) {
    res.status(400);
    throw new Error('Please add a sport name');
  }
  const sport = await Sport.create({ name, createdBy: req.user ? req.user._id : null });
  res.status(201).json(sport);
});

// Get all sports
const getSports = asyncHandler(async (req, res) => {
  const sports = await Sport.find();
  res.status(200).json(sports);
});

module.exports = { createSport, getSports };

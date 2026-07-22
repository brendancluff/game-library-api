const mongoose = require('mongoose');
const Game = require('../models/game');

const getAll = async (req, res) => {
  try {
    const games = await Game.find().sort({ title: 1 });
    res.status(200).json(games);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to retrieve games',
      error: error.message
    });
  }
};

const getSingle = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid game ID'
      });
    }

    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({
        message: 'Game not found'
      });
    }

    res.status(200).json(game);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to retrieve game',
      error: error.message
    });
  }
};

const createGame = async (req, res) => {
  try {
    const game = await Game.create(req.body);

    res.status(201).json({
      message: 'Game created successfully',
      game
    });
  } catch (error) {
    handleMongooseError(error, res);
  }
};

const updateGame = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid game ID'
      });
    }

    const game = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!game) {
      return res.status(404).json({
        message: 'Game not found'
      });
    }

    res.status(200).json({
      message: 'Game updated successfully',
      game
    });
  } catch (error) {
    handleMongooseError(error, res);
  }
};

const deleteGame = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid game ID'
      });
    }

    const game = await Game.findByIdAndDelete(req.params.id);

    if (!game) {
      return res.status(404).json({
        message: 'Game not found'
      });
    }

    res.status(200).json({
      message: 'Game deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete game',
      error: error.message
    });
  }
};

const handleMongooseError = (error, res) => {
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map(
      (validationError) => validationError.message
    );

    return res.status(400).json({
      message: 'Game validation failed',
      errors
    });
  }

  return res.status(500).json({
    message: 'An unexpected server error occurred',
    error: error.message
  });
};

module.exports = {
  getAll,
  getSingle,
  createGame,
  updateGame,
  deleteGame
};
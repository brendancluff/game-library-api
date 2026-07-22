const mongoose = require('mongoose');
const Developer = require('../models/developer');

const getAll = async (req, res) => {
  try {
    const developers = await Developer.find().sort({ name: 1 });
    res.status(200).json(developers);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to retrieve developers',
      error: error.message
    });
  }
};

const getSingle = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid developer ID'
      });
    }

    const developer = await Developer.findById(req.params.id);

    if (!developer) {
      return res.status(404).json({
        message: 'Developer not found'
      });
    }

    res.status(200).json(developer);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to retrieve developer',
      error: error.message
    });
  }
};

const createDeveloper = async (req, res) => {
  try {
    const developer = await Developer.create(req.body);

    res.status(201).json({
      message: 'Developer created successfully',
      developer
    });
  } catch (error) {
    handleMongooseError(error, res);
  }
};

const updateDeveloper = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid developer ID'
      });
    }

    const developer = await Developer.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!developer) {
      return res.status(404).json({
        message: 'Developer not found'
      });
    }

    res.status(200).json({
      message: 'Developer updated successfully',
      developer
    });
  } catch (error) {
    handleMongooseError(error, res);
  }
};

const deleteDeveloper = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid developer ID'
      });
    }

    const developer = await Developer.findByIdAndDelete(req.params.id);

    if (!developer) {
      return res.status(404).json({
        message: 'Developer not found'
      });
    }

    res.status(200).json({
      message: 'Developer deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to delete developer',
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
      message: 'Developer validation failed',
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
  createDeveloper,
  updateDeveloper,
  deleteDeveloper
};
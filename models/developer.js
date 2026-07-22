const mongoose = require('mongoose');

const developerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Developer name is required'],
      trim: true,
      minlength: [2, 'Developer name must contain at least 2 characters'],
      maxlength: [100, 'Developer name cannot exceed 100 characters']
    },

    country: {
      type: String,
      required: [true, 'Country is required'],
      trim: true,
      maxlength: [75, 'Country cannot exceed 75 characters']
    },

    foundedYear: {
      type: Number,
      required: [true, 'Founded year is required'],
      min: [1800, 'Founded year must be 1800 or later'],
      max: [
        new Date().getFullYear(),
        'Founded year cannot be in the future'
      ]
    },

    website: {
      type: String,
      required: [true, 'Website is required'],
      trim: true
    },

    active: {
      type: Boolean,
      required: [true, 'Active status is required']
    }
  },
  {
    timestamps: true,
    collection: 'developers'
  }
);

module.exports = mongoose.model('Developer', developerSchema);
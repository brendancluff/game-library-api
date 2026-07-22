const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [2, 'Title must contain at least 2 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters']
    },

    genre: {
      type: String,
      required: [true, 'Genre is required'],
      trim: true,
      maxlength: [50, 'Genre cannot exceed 50 characters']
    },

    platform: {
      type: String,
      required: [true, 'Platform is required'],
      trim: true,
      maxlength: [50, 'Platform cannot exceed 50 characters']
    },

    releaseDate: {
      type: Date,
      required: [true, 'Release date is required']
    },

    developer: {
      type: String,
      required: [true, 'Developer is required'],
      trim: true,
      maxlength: [100, 'Developer cannot exceed 100 characters']
    },

    publisher: {
      type: String,
      required: [true, 'Publisher is required'],
      trim: true,
      maxlength: [100, 'Publisher cannot exceed 100 characters']
    },

    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [10, 'Rating cannot exceed 10']
    },

    completed: {
      type: Boolean,
      required: [true, 'Completed status is required']
    },

    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must contain at least 10 characters'],
      maxlength: [1000, 'Description cannot exceed 1000 characters']
    }
  },
  {
    timestamps: true,
    collection: 'games'
  }
);

module.exports = mongoose.model('Game', gameSchema);
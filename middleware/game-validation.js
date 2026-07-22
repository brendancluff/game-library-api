const { body, validationResult } = require('express-validator');

const gameValidationRules = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Title must contain between 2 and 100 characters'),

  body('genre')
    .trim()
    .notEmpty()
    .withMessage('Genre is required')
    .isLength({ max: 50 })
    .withMessage('Genre cannot exceed 50 characters'),

  body('platform')
    .trim()
    .notEmpty()
    .withMessage('Platform is required')
    .isLength({ max: 50 })
    .withMessage('Platform cannot exceed 50 characters'),

  body('releaseDate')
    .notEmpty()
    .withMessage('Release date is required')
    .isISO8601()
    .withMessage('Release date must be a valid date'),

  body('developer')
    .trim()
    .notEmpty()
    .withMessage('Developer is required')
    .isLength({ max: 100 })
    .withMessage('Developer cannot exceed 100 characters'),

  body('publisher')
    .trim()
    .notEmpty()
    .withMessage('Publisher is required')
    .isLength({ max: 100 })
    .withMessage('Publisher cannot exceed 100 characters'),

  body('rating')
    .notEmpty()
    .withMessage('Rating is required')
    .isFloat({ min: 1, max: 10 })
    .withMessage('Rating must be between 1 and 10'),

  body('completed')
    .exists()
    .withMessage('Completed status is required')
    .isBoolean()
    .withMessage('Completed must be true or false'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must contain between 10 and 1000 characters')
];

const validateGame = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Game validation failed',
      errors: errors.array()
    });
  }

  next();
};

module.exports = {
  gameValidationRules,
  validateGame
};
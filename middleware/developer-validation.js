const { body, validationResult } = require('express-validator');

const developerValidationRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Developer name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Developer name must contain between 2 and 100 characters'),

  body('country')
    .trim()
    .notEmpty()
    .withMessage('Country is required')
    .isLength({ max: 75 })
    .withMessage('Country cannot exceed 75 characters'),

  body('foundedYear')
    .notEmpty()
    .withMessage('Founded year is required')
    .isInt({
      min: 1800,
      max: new Date().getFullYear()
    })
    .withMessage('Founded year must be valid and cannot be in the future'),

  body('website')
    .trim()
    .notEmpty()
    .withMessage('Website is required')
    .isURL({
      protocols: ['http', 'https'],
      require_protocol: true
    })
    .withMessage('Website must be a valid URL beginning with http or https'),

  body('active')
    .exists()
    .withMessage('Active status is required')
    .isBoolean()
    .withMessage('Active must be true or false')
];

const validateDeveloper = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Developer validation failed',
      errors: errors.array()
    });
  }

  next();
};

module.exports = {
  developerValidationRules,
  validateDeveloper
};
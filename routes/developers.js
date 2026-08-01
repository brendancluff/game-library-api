const express = require('express');

const developersController = require('../controllers/developers');

const {
  developerValidationRules,
  validateDeveloper
} = require('../middleware/developer-validation');

const {
  isAuthenticated
} = require('../middleware/authentication');

const router = express.Router();

router.get('/', developersController.getAll);
router.get('/:id', developersController.getSingle);

router.post(
  '/',
  isAuthenticated,
  developerValidationRules,
  validateDeveloper,
  developersController.createDeveloper
);

router.put(
  '/:id',
  isAuthenticated,
  developerValidationRules,
  validateDeveloper,
  developersController.updateDeveloper
);

router.delete(
  '/:id',
  isAuthenticated,
  developersController.deleteDeveloper
);

module.exports = router;
const express = require('express');

const developersController = require('../controllers/developers');

const {
  developerValidationRules,
  validateDeveloper
} = require('../middleware/developer-validation');

const router = express.Router();

router.get('/', developersController.getAll);
router.get('/:id', developersController.getSingle);

router.post(
  '/',
  developerValidationRules,
  validateDeveloper,
  developersController.createDeveloper
);

router.put(
  '/:id',
  developerValidationRules,
  validateDeveloper,
  developersController.updateDeveloper
);

router.delete('/:id', developersController.deleteDeveloper);

module.exports = router;
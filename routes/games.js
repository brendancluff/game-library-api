const express = require('express');

const gamesController = require('../controllers/games');

const {
  gameValidationRules,
  validateGame
} = require('../middleware/game-validation');

const {
  isAuthenticated
} = require('../middleware/authentication');

const router = express.Router();

router.get('/', gamesController.getAll);
router.get('/:id', gamesController.getSingle);

router.post(
  '/',
  isAuthenticated,
  gameValidationRules,
  validateGame,
  gamesController.createGame
);

router.put(
  '/:id',
  isAuthenticated,
  gameValidationRules,
  validateGame,
  gamesController.updateGame
);

router.delete(
  '/:id',
  isAuthenticated,
  gamesController.deleteGame
);

module.exports = router;
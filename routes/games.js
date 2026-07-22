const express = require('express');

const gamesController = require('../controllers/games');

const {
  gameValidationRules,
  validateGame
} = require('../middleware/game-validation');

const router = express.Router();

router.get('/', gamesController.getAll);
router.get('/:id', gamesController.getSingle);

router.post(
  '/',
  gameValidationRules,
  validateGame,
  gamesController.createGame
);

router.put(
  '/:id',
  gameValidationRules,
  validateGame,
  gamesController.updateGame
);

router.delete('/:id', gamesController.deleteGame);

module.exports = router;
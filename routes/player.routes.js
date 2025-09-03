const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { Player, Team, User } = db;

// CREATE
router.post('/', async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.json(player);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  try {
    const players = await Player.findAll({
      include: [Team, User]
    });
    res.json(players);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id, {
      include: [Team, User]
    });
    if (player) res.json(player);
    else res.status(404).json({ error: 'Player not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const [updated] = await Player.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) res.json({ updated });
    else res.status(404).json({ error: 'Player not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Player.destroy({
      where: { id: req.params.id }
    });
    if (deleted) res.json({ deleted });
    else res.status(404).json({ error: 'Player not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
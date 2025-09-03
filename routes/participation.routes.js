const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { Participation, User, Tournament } = db;

// CREATE
router.post('/', async (req, res) => {
  try {
    const participation = await Participation.create(req.body);
    res.json(participation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  try {
    const participations = await Participation.findAll({
      include: [User, Tournament]
    });
    res.json(participations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const participation = await Participation.findByPk(req.params.id, {
      include: [User, Tournament]
    });
    if (participation) res.json(participation);
    else res.status(404).json({ error: 'Participation not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const [updated] = await Participation.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) res.json({ updated });
    else res.status(404).json({ error: 'Participation not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Participation.destroy({
      where: { id: req.params.id }
    });
    if (deleted) res.json({ deleted });
    else res.status(404).json({ error: 'Participation not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
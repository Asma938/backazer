const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { Match } = db;

// CREATE
router.post('/', async (req, res) => {
  try {
    const record = await Match.create(req.body);
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  try {
    const records = await Match.findAll();
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const record = await Match.findByPk(req.params.id);
    if (record) res.json(record);
    else res.status(404).json({ error: 'Match not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const [updated] = await Match.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) res.json({ updated });
    else res.status(404).json({ error: 'Match not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Match.destroy({
      where: { id: req.params.id }
    });
    if (deleted) res.json({ deleted });
    else res.status(404).json({ error: 'Match not found' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
const express = require('express');
const Equipment = require('../models/Equipment');
const router = express.Router();

router.post('/', async (req, res) => {
  const equipment = await Equipment.create(req.body);
  res.json(equipment);
});

router.get('/', async (req, res) => {
  const list = await Equipment.findAll();
  res.json(list);
});

router.get('/:id', async (req, res) => {
  const eq = await Equipment.findByPk(req.params.id);
  res.json(eq);
});

router.put('/:id', async (req, res) => {
  const eq = await Equipment.findByPk(req.params.id);
  if (!eq) return res.status(404).json({ error: 'Not found' });
  await eq.update(req.body);
  res.json(eq);
});

router.delete('/:id', async (req, res) => {
  const eq = await Equipment.findByPk(req.params.id);
  if (!eq) return res.status(404).json({ error: 'Not found' });
  await eq.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const { Team, User, Player } = require('../config/db');

router.post('/', async (req, res) => {
  const team = await Team.create(req.body);
  res.json(team);
});

router.get('/', async (req, res) => {
  const teams = await Team.findAll({ include: ['Users', 'Players'] });
  res.json(teams);
});

router.get('/:id', async (req, res) => {
  const team = await Team.findByPk(req.params.id, {
    include: ['Users', 'Players']
  });
  res.json(team);
});

router.put('/:id', async (req, res) => {
  const team = await Team.findByPk(req.params.id);
  if (!team) return res.status(404).json({ error: 'Not found' });
  await team.update(req.body);
  res.json(team);
});

router.delete('/:id', async (req, res) => {
  const team = await Team.findByPk(req.params.id);
  if (!team) return res.status(404).json({ error: 'Not found' });
  await team.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;
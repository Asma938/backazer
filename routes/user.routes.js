const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const router = express.Router();

// Créer un utilisateur
router.post('/', async (req, res) => {
  try {
    const { email, password, role, teamId } = req.body;

    if (!password) {
      return res.status(400).json({ error: 'Password is required' });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash, role, teamId });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Obtenir tous les utilisateurs
router.get('/', async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

// Obtenir un utilisateur par ID
router.get('/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  res.json(user);
});

// Modifier un utilisateur
router.put('/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  await user.update(req.body);
  res.json(user);
});

// Supprimer un utilisateur
router.delete('/:id', async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  await user.destroy();
  res.json({ message: 'User deleted' });
});

module.exports = router;

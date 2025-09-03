// ces routes ne gèrent que l'enregistrement local des paiements dans ta base de données. 
// Elle ne déclenche aucun vrai paiement via Stripe.
// Paiement fictif


const express = require('express');
const Payment = require('../models/Payment');
const router = express.Router();

// Créer un paiement dans ta base
router.post('/', async (req, res) => {
  const payment = await Payment.create(req.body);
  res.json(payment);
});

// Récupérer tous les paiements
router.get('/', async (req, res) => {
  const list = await Payment.findAll();
  res.json(list);
});

// Récupérer un paiement par ID
router.get('/:id', async (req, res) => {
  const p = await Payment.findByPk(req.params.id);
  res.json(p);
});

// Modifier un paiement
router.put('/:id', async (req, res) => {
  const p = await Payment.findByPk(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  await p.update(req.body);
  res.json(p);
});

// Supprimer un paiement
router.delete('/:id', async (req, res) => {
  const p = await Payment.findByPk(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });
  await p.destroy();
  res.json({ message: 'Deleted' });
});

module.exports = router;

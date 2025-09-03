const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const Payment = require('../models/Payment'); // n'oublie pas ce require

// Route de paiement
router.post('/checkout', async (req, res) => {
  try {
    const { amount } = req.body;
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: { name: 'Ticket E-sport TSK' },
          unit_amount: amount * 100,
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: 'http://localhost:3000/success',
      cancel_url: 'http://localhost:3000/cancel',
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error('Stripe Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Webhook Stripe
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

router.post('/WebStripeHook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error('Webhook Error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    console.log('✅ Paiement terminé avec succès :', session);

    try {
      await Payment.create({
        stripeSessionId: session.id,
        email: session.customer_details.email,
        amount: session.amount_total / 100,
        status: session.payment_status,
      });
      console.log('✅ Paiement enregistré dans la BDD');
    } catch (error) {
      console.error('❌ Erreur BDD Payment:', error.message);
    }
  }

  res.status(200).json({ received: true });
});

module.exports = router;
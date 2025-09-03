//WebStripeHooks sers a envoyer la notification de payement

const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const Payment = require('../models/Payment');
const bodyParser = require('body-parser');

router.post(
  '/webhook',
  bodyParser.raw({ type: 'application/json' }), // Stripe demande du raw body
  async (req, res) => {
    const sig = req.headers['stripe-signature'];

    try {
      const event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET // à configurer depuis Stripe dashboard
      );

      if (event.type === 'checkout.session.completed') {
        const session = event.data.object;

        // Enregistrement du paiement en base
        await Payment.create({
          stripeId: session.payment_intent,
          amount: session.amount_total / 100,
          email: session.customer_email,
          status: session.payment_status,
        });

        console.log('✅ Paiement enregistré');
      }

      res.status(200).send('OK');
    } catch (err) {
      console.error('Webhook Stripe ERROR:', err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
    }
  }
);

module.exports = router;
require('dotenv').config();
const express = require("express");
const cors = require("cors");
const db = require('./config/db.js');

const app = express();

// ✅ Middleware pour parser les requêtes JSON (DOIT être en premier)
app.use(express.json());

// ✅ Autoriser les requêtes cross-origin (CORS)
app.use(cors());

// ✅ Stripe webhook (doit être avant json si besoin de raw body)
app.use('/api/stripe/WebStripeHook', require('./routes/stripe.routes'));

// ✅ Routes API
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/equipments", require("./routes/equipment.routes"));
app.use("/api/teams", require("./routes/team.routes"));
app.use("/api/payments", require("./routes/payment.routes"));
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/matches", require("./routes/match.routes"));
app.use("/api/players", require("./routes/player.routes"));
app.use("/api/participations", require("./routes/participation.routes"));
app.use("/api/upload", require("./routes/upload.routes"));
app.use("/api/stripe", require("./routes/stripe.routes")); // checkout
app.use("/uploads", express.static("uploads")); // fichiers statiques

// ✅ Sync Sequelize et démarrer le serveur
db.sequelize.sync({ alter: true }).then(() => {
  console.log('✅ DB synced');
  app.listen(5000, () => console.log('🚀 Server running on port 5000'));
});
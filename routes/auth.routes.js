const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('../config/db'); // Import de la config Sequelize
const User = db.User; // Récupération du modèle User
const auth = require('../middleware/auth.middleware');

const router = express.Router();

// ✅ ROUTE D’INSCRIPTION
router.post('/register', async (req, res) => {
  try {
    console.log("✅ [BACKEND] Route /register appelée");
    console.log("📩 Headers:", req.headers);
    console.log("📦 Corps reçu (req.body):", req.body);

    const { pseudo, email, password } = req.body;

    if (!pseudo || !email || !password) {
      return res.status(400).json({ error: "Tous les champs sont requis." });
    }

    // Vérifie si l'utilisateur existe déjà
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "Cet email est déjà utilisé." });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création du nouvel utilisateur
    const user = await User.create({
      pseudo,
      email,
      password: hashedPassword,
    });

    console.log("✅ Utilisateur créé :", user.toJSON());

    res.status(201).json({
      message: "Inscription réussie",
      id: user.id,
      pseudo: user.pseudo,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    console.error("❌ Erreur dans /register :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// ✅ ROUTE DE CONNEXION
router.post('/login', async (req, res) => {
  try {
    console.log("✅ [BACKEND] Route /login appelée");
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(400).json({ error: 'Identifiants invalides' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Identifiants invalides' });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token });
  } catch (error) {
    console.error("❌ Erreur dans /login :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

// ✅ ROUTE D’INFOS DE L’UTILISATEUR CONNECTÉ
router.get('/me', auth, async (req, res) => {
  try {
    console.log("✅ [BACKEND] Route /me appelée");
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'email', 'pseudo', 'role']
    });

    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    res.json(user);
  } catch (error) {
    console.error("❌ Erreur dans /me :", error);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

module.exports = router;

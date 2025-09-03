const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Configuration de multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const type = req.params.type;
    const allowedTypes = ['equipment', 'team'];

    if (!allowedTypes.includes(type)) {
      return cb(new Error('Type invalide'), null);
    }

    const dir = path.join(__dirname, `../uploads/${type}s`);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}${ext}`);
  }
});

const upload = multer({ storage });

// 📤 Route POST : upload d'image
router.post('/:type', upload.single('image'), (req, res) => {
  const type = req.params.type;
  const allowedTypes = ['equipment', 'team'];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({ error: 'Type invalide (equipment ou team seulement).' });
  }

  if (!req.file) {
    return res.status(400).json({ error: 'Aucune image envoyée.' });
  }

  const imageUrl = `http://localhost:5000/uploads/${type}s/${req.file.filename}`;

  res.json({
    message: 'Image uploadée avec succès',
    imageUrl,
  });
});

// 🗑️ Route DELETE : suppression d'image
router.delete('/:type/:filename', (req, res) => {
  const { type, filename } = req.params;
  const allowedTypes = ['equipment', 'team'];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({ error: 'Type invalide (equipment ou team seulement).' });
  }

  const filePath = path.join(__dirname, `../uploads/${type}s/${filename}`);

  if (fs.existsSync(filePath)) {
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error('Erreur lors de la suppression :', err);
        return res.status(500).json({ error: 'Erreur lors de la suppression.' });
      }
      return res.json({ message: 'Image supprimée avec succès.' });
    });
  } else {
    return res.status(404).json({ error: 'Image non trouvée.' });
  }
});

module.exports = router;
require('dotenv').config();
const authMiddleware = require('./middleware/auth');
const express = require('express');
const { Pool } = require('pg');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { MongoClient } = require('mongodb');


const app = express();
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017';
const client = new MongoClient(uri);

let db;

async function connectDB() {
  try {
    await client.connect();
    db = client.db('api_transfert_bridge'); // nom de ta base
    console.log('Connecté à MongoDB ✅');
  } catch (error) {
    console.error('Erreur connexion MongoDB:', error);
  }
}

connectDB();

const port = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(express.json());

// Connexion à PostgreSQL
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Route de test pour vérifier la connexion à la BDD
app.get('/test', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({
      message: `Bienvenue ${req.user.username} 👋 API sécurisée et opérationnelle 🔐`,
      serverTime: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erreur base de données', details: error.message });
  }
});

// Clé secrète pour JWT
const JWT_SECRET = process.env.JWT_SECRET || 'change-moi-en-vite!';

// Utilisateur en dur (à remplacer par une requête vers ta BDD bientôt)
const users = [
  {
    username: 'api_user',
    passwordHash: '$2b$10$z.l/U.Sx8arY6N/0MVgiLuxiCv7LMt/vP2QgmQSJrthyuJhlOBH1i' // @TransfertNiger24!
  }
];

// Route d'authentification
app.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await db.collection('users').findOne({ username });

    if (!user) {
      return res.status(401).json({ message: 'Utilisateur introuvable ❌' });
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      return res.status(401).json({ message: 'Mot de passe incorrect 🔐' });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username, roles: user.roles },
      process.env.JWT_SECRET || 'secret-key',
      { expiresIn: '2h' }
    );

    res.status(200).json({ token, username: user.username, roles: user.roles });
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).json({ message: 'Erreur serveur 💥' });
  }
});


// Démarrage du serveur (une seule fois !)
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});

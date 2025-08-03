import express from 'express';
import pool from './../db';

const router = express.Router();

// Route pour créer un utilisateur
router.post('/users', async (req, res) => {
  const { nom, prenom, email } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO utilisateurs (nom, prenom, email) VALUES ($1, $2, $3) RETURNING *',
      [nom, prenom, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Erreur lors de la création de l’utilisateur :', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

export default router;

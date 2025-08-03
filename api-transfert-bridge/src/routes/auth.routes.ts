import express from 'express';

const router = express.Router();

// Endpoint de test
router.post('/login', (req, res) => {
  res.json({ message: 'Login route is working ✅' });
});

export default router;

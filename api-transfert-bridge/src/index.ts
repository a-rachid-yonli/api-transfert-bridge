import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import userRoutes from './routes/user.routes';
import transferRoutes from './routes/transfer.routes';
import authRoutes from './routes/auth.routes';
import pool from './db';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Vérifier la connexion à la base de données
pool.connect()
  .then(() => console.log('✅ Connexion à PostgreSQL réussie'))
  .catch(err => console.error('❌ Échec de connexion à PostgreSQL :', err));

// Routes
app.get('/', (_req, res) => {
  res.send('🌍 Bienvenue sur l’API TransfertBridge');
});

app.get('/test', (_req, res) => {
  res.send('🧪 Test API OK');
});

app.use('/api/utilisateurs', userRoutes);
app.use('/api/transfers', transferRoutes);
app.use('/api/auth', authRoutes);

// Lancer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});

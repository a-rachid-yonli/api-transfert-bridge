import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// GET /api/transfers
router.get('/', (_req: Request, res: Response) => {
  res.json({ message: "Bienvenue dans l’API de transferts ✨" });
});

// GET /api/transfers/ping
router.get('/ping', (_req: Request, res: Response) => {
  res.json({ message: 'pong 🏓' });
});

// POST /api/transfers/transfert
router.post('/transfert', (req: Request, res: Response) => {
  const { montant, expediteur, recepteur } = req.body;

  if (!montant || !expediteur || !recepteur) {
    return res.status(400).json({ message: 'Tous les champs sont requis.' });
  }

  const now = new Date();
  const logLine = `[${now.toISOString()}] Transfert de ${montant} XOF de ${expediteur} vers ${recepteur}\n`;

  const logFilePath = path.join(__dirname, '..', 'logs', 'transferts.log');

  fs.mkdirSync(path.dirname(logFilePath), { recursive: true });
  fs.appendFileSync(logFilePath, logLine);

  res.status(201).json({
    message: 'Transfert effectué avec succès 🎉',
    data: { montant, expediteur, recepteur }
  });
});

export default router;

import { z } from 'zod';

// Définition du schéma de validation pour les transferts avec Zod
export const transfertSchema = z.object({
  sender: z.string().email(), // L'expéditeur doit être une adresse email valide
  receiver: z.string().email(), // Le destinataire doit être une adresse email valide
  amount: z.number().positive(), // Le montant doit être un nombre positif
  operator: z.enum(['NITA', 'AMANA']), // L'opérateur doit être soit 'NITA' soit 'AMANA'
});
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transfertSchema = void 0;
const zod_1 = require("zod");
// Définition du schéma de validation pour les transferts avec Zod
exports.transfertSchema = zod_1.z.object({
    sender: zod_1.z.string().email(), // L'expéditeur doit être une adresse email valide
    receiver: zod_1.z.string().email(), // Le destinataire doit être une adresse email valide
    amount: zod_1.z.number().positive(), // Le montant doit être un nombre positif
    operator: zod_1.z.enum(['NITA', 'AMANA']), // L'opérateur doit être soit 'NITA' soit 'AMANA'
});

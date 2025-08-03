"use strict";
// Déclaration du module principal
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transfer = void 0;

// Import de Mongoose pour la gestion des modèles et schémas MongoDB
const mongoose_1 = require("mongoose");

// Définition du schéma de transfert
const transferSchema = new mongoose_1.Schema({
    // Expéditeur du transfert
    sender: { type: String, required: true },
    // Destinataire du transfert
    receiver: { type: String, required: true },
    // Opérateur utilisé pour le transfert (NITA ou AMANA)
    operator: { type: String, enum: ['NITA', 'AMANA'], required: true },
    // Montant original transféré
    originalAmount: { type: Number, required: true },
    // Montant net après commission
    netAmount: { type: Number, required: true },
    // Commission prélevée par le bridge
    bridgeCommission: { type: Number, required: true },
    // Statut du transfert (par défaut : success)
    status: { type: String, default: 'success' },
    // Date de création du transfert
    createdAt: { type: Date, default: Date.now }
});

// Création et exportation du modèle Transfer
exports.Transfer = (0, mongoose_1.model)('Transfer', transferSchema);

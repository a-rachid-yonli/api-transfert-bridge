"use strict";
// Fonction utilitaire pour gérer l'import des modules CommonJS/ESM
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};

// Déclaration du module principal
Object.defineProperty(exports, "__esModule", { value: true });

// Import de la librairie jsonwebtoken pour la gestion des tokens JWT
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));

// Clé secrète pour la vérification des tokens JWT
const JWT_SECRET = process.env.JWT_SECRET || 'change-moi-en-vite!';

// Middleware d'authentification pour Express
const authMiddleware = (req, res, next) => {
    // Récupération du header d'autorisation
    const authHeader = req.headers.authorization;
    // Vérification de la présence et du format du token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Token manquant ou mal formé' });
    }
    // Extraction du token
    const token = authHeader.split(' ')[1];
    try {
        // Vérification et décodage du token
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        // Ajout des infos utilisateur à la requête
        req.user = decoded;
        next();
    }
    catch (error) {
        // Token invalide ou expiré
        return res.status(403).json({ message: 'Token invalide ou expiré' });
    }
};

// Export du middleware pour utilisation dans l'application
exports.default = authMiddleware;

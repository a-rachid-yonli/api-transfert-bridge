"use strict";
// Fonction utilitaire pour gérer l'import des modules CommonJS/ESM
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
// Déclaration du module principal
Object.defineProperty(exports, "__esModule", { value: true });

// Import des dépendances principales
const express_1 = __importDefault(require("express")); // Framework web
const cors_1 = __importDefault(require("cors")); // Middleware CORS
const dotenv_1 = __importDefault(require("dotenv")); // Variables d'environnement
const transfert_controller_1 = require("./controllers/transfert.controller"); // Contrôleur de transfert
const mongodb_1 = require("mongodb"); // Client MongoDB
const pg_1 = require("pg"); // Client PostgreSQL
const bcryptjs_1 = __importDefault(require("bcryptjs")); // Hashage des mots de passe
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken")); // Gestion des tokens JWT
const authMiddleware = require('./middleware/auth'); // Middleware d'authentification

// Chargement des variables d'environnement
dotenv_1.default.config();

// Initialisation de l'application Express
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;

// Activation du middleware CORS
app.use((0, cors_1.default)());
// Middleware pour parser le JSON dans les requêtes
app.use(express_1.default.json()); // Pour lire le JSON dans les requêtes

// Route de test pour vérifier le fonctionnement de l'API
app.get('/', (_req, res) => {
    res.send('🚀 API Transfert Bridge opérationnelle !');
});

// Route principale pour effectuer un transfert
app.post('/transfert', transfert_controller_1.transfertHandler);

// Démarrage du serveur Express
app.listen(PORT, () => {
    console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});

// Configuration et connexion à MongoDB
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017';
const mongoClient = new mongodb_1.MongoClient(mongoUri);
let db;
async function connectMongo() {
    try {
        await mongoClient.connect();
        db = mongoClient.db('api_transfert_bridge');
        console.log('✅ Connecté à MongoDB');
    }
    catch (err) {
        console.error('❌ Erreur MongoDB :', err);
    }
}
connectMongo();

// Configuration du pool PostgreSQL
const pgPool = new pg_1.Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

// Route de login pour authentifier l'utilisateur
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await db.collection('users').findOne({ username });
        if (!user) {
            return res.status(401).json({ message: 'Utilisateur introuvable ❌' });
        }
        const validPassword = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!validPassword) {
            return res.status(401).json({ message: 'Mot de passe incorrect 🔐' });
        }
        // Génération du token JWT
        const token = jsonwebtoken_1.default.sign({ userId: user._id, username: user.username, roles: user.roles }, process.env.JWT_SECRET || 'secret-key', { expiresIn: '2h' });
        res.status(200).json({ token, username: user.username, roles: user.roles });
    }
    catch (err) {
        console.error('Erreur login:', err);
        res.status(500).json({ message: 'Erreur serveur 💥' });
    }
});

// Route protégée pour tester l'accès sécurisé
app.get('/test', authMiddleware, async (req, res) => {
    try {
        const result = await pgPool.query('SELECT NOW()');
        res.json({
            message: `Bienvenue ${req.user.username} 👋 API sécurisée et opérationnelle 🔐`,
            serverTime: result.rows[0].now,
        });
    }
    catch (err) {
        if (err instanceof Error) {
            res.status(500).json({ error: 'Erreur PostgreSQL', details: err.message });
        }
        else {
            res.status(500).json({ error: 'Erreur PostgreSQL', details: 'Erreur inconnue' });
        }
    }
});

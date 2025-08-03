"use strict";
// Fonction utilitaire pour gérer l'import des modules CommonJS/ESM
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
// Déclaration du module principal
Object.defineProperty(exports, "__esModule", { value: true });

// Chargement des variables d'environnement
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();

// Import des dépendances principales (Express, Mongoose)
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));

// Import des routes et du middleware d'authentification
// @ts-ignore
const auth_routes_1 = __importDefault(require("./src/routes/auth.routes"));
// @ts-ignore
const transfer_routes_1 = __importDefault(require("./src/routes/transfer.routes"));
const auth_middleware_1 = __importDefault(require("./src/middleware/auth.middleware"));

// Initialisation de l'application Express
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON dans les requêtes
app.use(express_1.default.json());

// Route publique pour la connexion (login)
app.use('/login', auth_routes_1.default);

// Routes protégées par le middleware d'authentification
app.use('/api/transfers', auth_middleware_1.default, transfer_routes_1.default);

// Connexion à MongoDB et démarrage du serveur Express
mongoose_1.default.connect('mongodb://localhost:27017/api_transfert_bridge')
    .then(() => {
        console.log('✅ Connexion à MongoDB réussie');
        app.listen(PORT, () => console.log(`🚀 Serveur en écoute sur le port ${PORT}`));
    })
    .catch(err => {
        console.error('❌ Erreur de connexion à MongoDB', err);
    });

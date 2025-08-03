"use strict";
// Déclaration du module principal
Object.defineProperty(exports, "__esModule", { value: true });
exports.transfertHandler = void 0;

// Importation du schéma de validation pour les transferts
const transfert_validator_1 = require("../validators/transfert.validator");
// Importation du service qui gère la logique métier du transfert
const transfertRouter_service_1 = require("../services/transfertRouter.service");

/**
 * Handler principal pour traiter les demandes de transfert.
 * - Valide les données reçues dans le corps de la requête.
 * - Appelle le service métier pour effectuer le transfert.
 * - Retourne une réponse JSON avec le résultat ou une erreur.
 */
const transfertHandler = async (req, res) => {
    try {
        // Validation des données du transfert avec le schéma Zod
        const validated = transfert_validator_1.transfertSchema.parse(req.body);
        // Appel du service pour exécuter la logique de transfert
        const result = await (0, transfertRouter_service_1.routeTransfer)(validated);
        // Réponse en cas de succès
        res.status(200).json({
            success: true,
            message: 'Transfert traité avec succès.',
            data: result,
        });
    }
    catch (error) {
        // Gestion des erreurs de validation (Zod)
        if (error.name === 'ZodError') {
            return res.status(400).json({
                success: false,
                // On retourne la liste des erreurs de validation avec le champ et le message
                errors: error.errors.map((err) => ({
                    field: err.path[0],
                    message: err.message,
                })),
            });
        }
        // Gestion des autres erreurs (ex: erreurs serveur)
        return res.status(500).json({
            success: false,
            // Message d'erreur serveur ou message par défaut
            message: error.message || 'Erreur interne du serveur.',
        });
    }
};

// Export du handler pour utilisation dans les routes
exports.transfertHandler = transfertHandler;

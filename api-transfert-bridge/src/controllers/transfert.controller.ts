// Importation des types pour les requêtes et réponses Express
import { Request, Response } from 'express';

// Importation du schéma de validation pour les transferts
import { transfertSchema } from '../validators/transfert.validator';

// Importation du service qui gère la logique métier du transfert
import { routeTransfer } from '../services/transfertRouter.service';

/**
 * Handler principal pour traiter les demandes de transfert.
 * - Valide les données reçues dans le corps de la requête.
 * - Appelle le service métier pour effectuer le transfert.
 * - Retourne une réponse JSON avec le résultat ou une erreur.
 */
export const transfertHandler = async (req: Request, res: Response) => {
  try {
    // Validation des données du transfert avec le schéma Zod
    const validated = transfertSchema.parse(req.body);

    // Appel du service pour exécuter la logique de transfert
    const result = await routeTransfer(validated);

    // Réponse en cas de succès
    res.status(200).json({
      success: true,
      message: 'Transfert traité avec succès.',
      data: result,
    });
  } catch (error: any) {
    // Gestion des erreurs de validation (Zod)
    if (error.name === 'ZodError') {
      return res.status(400).json({
        success: false,
        errors: error.errors.map((err: any) => ({
          field: err.path[0],
          message: err.message,
        })),
      });
    }

    // Gestion des autres erreurs (ex: erreurs serveur)
    return res.status(500).json({
      success: false,
      message: error.message || 'Erreur interne du serveur.',
    });
  }
};
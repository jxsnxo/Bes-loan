const { body } = require('express-validator');
const db = require('../database/dbLoan');

const validateLoan = [
    // Le revenu mensuel doit être > 1200$
    body('revenu_mensuel')
        .isFloat({ gt: 1200 }).withMessage('Le revenu mensuel doit être supérieur à 1200$'),

    // Le montant du prêt ne peut pas dépasser 5000$
    body('montant')
        .isFloat({ gt: 0, lt: 5001 }).withMessage('Le montant du prêt doit être entre 1$ et 5000$'),

    body('date_demande')
        .optional()
        .isISO8601().withMessage('La date de demande doit être une date valide'),

    // La date d’échéance ne peut pas être antérieure à la date du prêt
    // La date d'échéance ne peut pas être le même jour
    // La date d'échéance doit être un jour de semaine
    // L'utilisateur ne peut pas avoir plusieurs prêts avec la même date d'échéance
    body('date_echeance')
        .optional()
        .isISO8601().withMessage('La date d\'échéance doit être une date valide')
        .custom(async (value, { req }) => {
            const echeance = new Date(value);
            const demande = req.body.date_demande ? new Date(req.body.date_demande) : new Date();
            const userId = req.user?.id;

            // La date d’échéance ne peut pas être antérieure à la date du prêt
            if (echeance < demande) {
                throw new Error("La date d'échéance ne peut pas être antérieure à la date de demande");
            }

            // La date d'échéance ne peut pas être le même jour
            const demain = new Date();
            demain.setDate(demain.getDate() + 1);
            if (echeance < demain) {
                throw new Error("La date d’échéance doit être au minimum demain");
            }

            // La date d'échéance doit être un jour de semaine
            const jour = echeance.getDay(); // 0 = dimanche, 6 = samedi
            if (jour === 0 || jour === 6) {
                throw new Error("La date d'échéance doit tomber un jour de semaine");
            }

            // L'utilisateur ne peut pas avoir plusieurs prêts avec la même date d'échéance
            const existant = await db('loans')
                .where('user_id', userId)
                .andWhere('date_echeance', value);
            if (existant.length > 0) {
                throw new Error("Vous avez déjà un prêt avec cette date d’échéance");
            }

            return true;
        }),

    // Un utilisateur ne peut pas avoir plus de 3 prêts actifs
    body().custom(async (_, { req }) => {
        const userId = req.user?.id;
        if (!userId) {
            throw new Error("Utilisateur non authentifié.");
        }

        const activeLoans = await db('loans')
            .where('user_id', userId)
            .andWhere('date_echeance', '>=', db.fn.now());

        if (activeLoans.length >= 3) {
            throw new Error("L'utilisateur a déjà 3 prêts actifs");
        }
        return true;
    })
];

module.exports = validateLoan;

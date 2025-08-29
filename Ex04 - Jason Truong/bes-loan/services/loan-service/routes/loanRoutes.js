const express = require('express');
const Loan = require('../models/Loan');
const authMiddleware = require('../authentification/authMiddleware');
const validateLoan = require('../validator/loanValidator');
const { validationResult } = require('express-validator');

const router = express.Router();

// Route publique - accessible sans authentification
router.get('/', async (req, res) => {
    try {
        const loans = await Loan.getAll();
        res.json(loans);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur lors de la récupération des loans" });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const loan = await Loan.getById(req.params.id);
        if (!req.params.id) {
            return res.status(400).json({ message: "ID invalide" });
        }
        if (!loan) {
            return res.status(404).json({ message: "Prêt introuvable" });
        }
        res.json(loan);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// Route protégée - nécessite un token JWT
router.post('/', authMiddleware, validateLoan, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }

    const { revenu_mensuel, montant, date_echeance, date_demande } = req.body;

    try {

        const now = new Date(date_demande || new Date());
        const echeanceParDefaut = new Date(now);
        echeanceParDefaut.setMonth(echeanceParDefaut.getMonth() + 1);

        await Loan.create({
            user_id: req.user.id,
            revenu_mensuel,
            montant,
            date_echeance: date_echeance || echeanceParDefaut.toISOString().split('T')[0],
            date_demande: now.toISOString().split('T')[0]
        });

        res.status(201).json({ message: "Prêt ajouté avec succès !" });
    } catch (err) {
        console.error('Erreur lors de la création du prêt :', err);
        res.status(500).json({ message: "Erreur lors de la création du prêt", erreur: err.message });
    }
});


module.exports = router;
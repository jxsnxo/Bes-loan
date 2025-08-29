const express = require('express');
const Payment = require('../models/Payment');
const authMiddleware = require('../authentification/authMiddleware');
const valiatePayment = require('../validator/paymentValidator');
const { validationResult } = require('express-validator');
const { default: axios } = require('axios');
const db = require('../database/db');
const router = express.Router();
const LOAN_SERVICE_URL = "http://localhost:6000"

// Route publique - accessible sans authentification
router.get('/', async (req, res) => {
    try {
        const orders = await Payment.getAll();
        res.json(orders);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur lors de la récupération des payments" });
    }
});

// Route protégée - nécessite un token JWT
router.post('/', authMiddleware, valiatePayment, async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({ errors: errors.array() });
    }

    try {
        const { loan_id, amount_paid } = req.body;
        const user_id = req.user.id;
        const response = await axios.get(`${LOAN_SERVICE_URL}/loans/${loan_id}`);
        const loan = response.data;

        if (!loan || loan.id !== parseInt(loan_id)) {
            return res.status(404).json({ message: "Prêt introuvable ou ID invalide" });
        }
        const amount_to_pay = parseFloat(loan.montant);

        const result = await Payment.getTotalPaidByLoan(user_id, loan_id);
        const total_paid = parseFloat(result.total_paid || 0);
        const new_total_paid = total_paid + parseFloat(amount_paid);
        const amount_left = amount_to_pay - new_total_paid;

        await db.transaction(async trx => {
            await trx('payments').insert({
                user_id,
                loan_id: loan.id,
                amount_to_pay,
                amount_paid,
                amount_left,
                remboursement_date: new_total_paid >= amount_to_pay
                    ? new Date().toISOString().split('T')[0]
                    : null
            });
        });

        res.status(201).json({ message: "Paiement ajouté avec succès !" });
    } catch (err) {
        console.error('Erreur lors de la création du paiement :', err);
        res.status(500).json({ message: "Erreur lors de la création du paiement", erreur: err.message });
    }
});


module.exports = router;
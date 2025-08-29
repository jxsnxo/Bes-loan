const { body } = require('express-validator');
const db = require('../database/db');

const validatePayment = [
    body('amount_paid')
        .isFloat({ gt: 0 }).withMessage('Le montant payé doit être un nombre positif supérieur à 0'),
];

module.exports = validatePayment;

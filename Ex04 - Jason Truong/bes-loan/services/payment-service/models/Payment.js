// services/order-service/models/Order.js
const db = require('../database/db');

class Payment {

    static async create({ user_id, loan_id, amount_to_pay, amount_paid, amount_left, remboursement_date }) {
        return db('payments').insert({
            user_id,
            loan_id,
            amount_to_pay,
            amount_paid,
            amount_left,
            remboursement_date
        });
    }

    static async getAll() {
        return db('payments').select('*');
    }

    static async getTotalPaidByLoan(user_id, loan_id) {
        const result = await db('payments')
            .where({ user_id, loan_id })
            .sum('amount_paid as total_paid');
        return result[0];
    }
}

module.exports = Payment;

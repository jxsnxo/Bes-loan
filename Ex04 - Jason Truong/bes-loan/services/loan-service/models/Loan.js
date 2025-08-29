const db = require('../database/dbLoan');

class Loan {
    static async create({ user_id, revenu_mensuel, montant, date_echeance, date_demande }) {
        return db('loans').insert({
            user_id,
            revenu_mensuel,
            montant,
            date_echeance,
            date_demande
        });
    }

    static async getAll() {
        return db('loans').select('*');
    }

    static async getById(id) {
        return db('loans').where({id}).first();
    }
}

module.exports = Loan;



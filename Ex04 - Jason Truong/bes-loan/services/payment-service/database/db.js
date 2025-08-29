const knex = require('knex');
const path = require('path');


// Configuration de la base SQLite avec Knex
const db = knex({
    client: 'sqlite3', // Utilisation de SQLite comme base de données
    connection: {
        filename: path.join(__dirname, 'payment.db')
    },
    useNullAsDefault: true // Obligatoire pour SQLite sinon certaines valeurs seront nulles
});

// Vérifie si la table 'payments' existe dans la base de données
db.schema.hasTable('payments').then(exists => {
    if (!exists) {
        // Si la table n'existe pas, on la crée
        return db.schema.createTable('payments', table => {
            // Clé primaire auto-incrémentée pour chaque paiement
            table.increments('id').primary();

            // ID de l'utilisateur ayant effectué le paiement (obligatoire)
            table.integer('user_id').notNullable();

            // ID du prêt associé à ce paiement (en string ici, mais souvent un integer ; attention si tu veux le lier à une clé étrangère)
            table.string('loan_id').notNullable();

            // Montant total à rembourser pour ce prêt (au moment du paiement)
            table.decimal('amount_to_pay', 10, 2).unsigned().notNullable();

            // Montant payé à cette date précise
            table.decimal('amount_paid', 10, 2).unsigned().notNullable();

            // Montant restant à rembourser après ce paiement
            table.decimal('amount_left', 10, 2).unsigned().notNullable();

            // Date à laquelle la totalité du prêt a été remboursée (nullable si pas encore terminé)
            table.date('remboursement_date').nullable();
        });
    }
});



module.exports = db;

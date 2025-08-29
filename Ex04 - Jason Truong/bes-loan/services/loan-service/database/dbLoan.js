const knex = require('knex');


// Configuration de la base SQLite avec Knex
const dbLoan = knex({
    client: 'sqlite3', // Utilisation de SQLite comme base de données
    connection: {
        filename: require('path').join(__dirname, 'loan.db')
    },
    useNullAsDefault: true // Obligatoire pour SQLite sinon certaines valeurs seront nulles
});

// Vérifie si la table 'loans' existe déjà dans la base de données
dbLoan.schema.hasTable('loans').then(exists => {
    if (!exists) {
        // Si la table n'existe pas, on la crée
        return dbLoan.schema.createTable('loans', table => {
            // Clé primaire auto-incrémentée
            table.increments('id').primary();

            // Référence à l'utilisateur (doit être non nul)
            table.integer('user_id').notNullable();

            // Revenu mensuel déclaré pour la demande de prêt (nombre décimal avec 2 décimales)
            table.decimal('revenu_mensuel', 10, 2).notNullable();

            // Montant du prêt demandé (nombre décimal avec 2 décimales)
            table.decimal('montant', 10, 2).notNullable();

            // Date d'échéance de remboursement du prêt (obligatoire)
            table.date('date_echeance').notNullable();

            // Date à laquelle la demande a été faite (par défaut : date/heure actuelle)
            table.date('date_demande').notNullable().defaultTo(dbLoan.raw('CURRENT_TIMESTAMP'));
        });
    }
});

module.exports = dbLoan;

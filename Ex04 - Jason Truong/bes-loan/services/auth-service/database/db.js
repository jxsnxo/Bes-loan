const knex = require('knex'); 

const db = knex({
    client: 'sqlite3', 
    connection: {
        filename: require('path').join(__dirname, 'auth.db')
    },
    useNullAsDefault: true 
});

// Vérifie si la table 'users' existe déjà, sinon la crée
db.schema.hasTable('users').then(exists => {
    if (!exists) {
        return db.schema.createTable('users', table => {
            table.increments('id').primary(); // ID unique auto-incrémenté
            table.string('name').notNullable(); // Nom de l'utilisateur
            table.string('email').unique().notNullable(); // Email unique
            table.string('password').notNullable(); // Mot de passe haché
        });
    }
});

module.exports = db;

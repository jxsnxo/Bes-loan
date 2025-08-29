const db = require('../database/db'); // Import de la base de données

class User {
    // Crée un nouvel utilisateur en base de données
    static async create(name, email, password) {
        return db('users').insert({ name, email, password });
    }

    // Recherche un utilisateur par email
    static async findByEmail(email) {
        return db('users').where({ email }).first();
    }

    // Recherche un utilisateur par ID
    static async findById(id) {
        return db('users').where({ id }).first();
    }
}

module.exports = User;

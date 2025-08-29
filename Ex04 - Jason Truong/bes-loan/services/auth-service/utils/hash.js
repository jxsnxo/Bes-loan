const bcrypt = require('bcryptjs'); // Importation de bcryptjs pour sécuriser les mots de passe

// Fonction pour hacher un mot de passe
async function hashPassword(password) {
    const salt = await bcrypt.genSalt(10); // Génère un sel (ajoute de la complexité)
    return await bcrypt.hash(password, salt); // Hache le mot de passe avec le sel
}

// Fonction pour comparer un mot de passe en clair avec un hash stocké
async function comparePassword(password, hash) {
    return await bcrypt.compare(password, hash); // Renvoie true si le mot de passe est correct
}

module.exports = { hashPassword, comparePassword };

const jwt = require('jsonwebtoken'); // Importation de jsonwebtoken pour créer et vérifier des tokens JWT

const SECRET_KEY = process.env.JWT_SECRET || "secret_jwt_key"; // Clé secrète pour signer les tokens

// Fonction pour générer un token JWT
function generateToken(user) {
    return jwt.sign(
        { id: user.id, email: user.email }, // Données contenues dans le token
        SECRET_KEY, 
        { expiresIn: '1h' } // Expiration après 1 heure
    );
}

// Fonction pour vérifier un token JWT
function verifyToken(token) {
    return jwt.verify(token, SECRET_KEY); // Vérifie et décode le token
}

module.exports = { generateToken, verifyToken };

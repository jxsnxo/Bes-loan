const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || "secret_jwt_key";

function authMiddleware(req, res, next) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(403).json({ message: "Token requis. Veuillez vous connecter." });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: "Token invalide" });
    }
}

module.exports = authMiddleware;
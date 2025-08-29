const express = require('express');
const User = require('../models/User');
const { generateToken } = require('../utils/jwt');
const { hashPassword, comparePassword } = require('../utils/hash');
const {validateRegister, validateLogin} = require('../validator/authValidator')
const {validationResult} = require('express-validator');


const router = express.Router();

// Route d’inscription
router.post('/register', validateRegister, async (req, res) => {

    const errors = validationResult (req);

    if(!errors.isEmpty()){
       return res.status(422).json({errors: errors.array()});
    }

    const { name, email, password } = req.body;
    
    // Vérifie si l'utilisateur existe déjà
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
        return res.status(400).json({ message: "Email déjà utilisé" });
    }

    const hashedPassword = await hashPassword(password);
    await User.create(name, email, hashedPassword);
    
    res.status(201).json({ message: "Utilisateur inscrit avec succès !" });
});

// Route de connexion
router.post('/login', validateLogin, async (req, res) => {
    const errors = validationResult (req);

    if(!errors.isEmpty()){
       return res.status(422).json({errors: errors.array()});
    }

    const { email, password } = req.body;
    const user = await User.findByEmail(email);

    if (!user || !(await comparePassword(password, user.password))) {
        return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    const token = generateToken(user);
    res.json({ token });
});

module.exports = router;

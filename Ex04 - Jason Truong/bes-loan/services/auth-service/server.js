const express = require('express');
const bodyParser = require('body-parser'); // Permet de lire les requêtes JSON
const authRoutes = require('./routes/authRoutes'); // Importe les routes d'authentification

const app = express();
app.use(bodyParser.json()); // Convertit le corps des requêtes en JSON

app.use('/auth', authRoutes); // Associe les routes d'authentification

app.listen(4000, () => {
    console.log("✅ Auth Service démarré sur http://localhost:4000");
});

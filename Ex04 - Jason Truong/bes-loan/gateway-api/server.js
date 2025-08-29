const express = require('express');
const axios = require('axios'); // Permet d'envoyer des requêtes HTTP à d'autres services
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./swagger.yaml');

const app = express();
app.use(express.json()); // Active l'utilisation de JSON
app.use('/api', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Redirection vers le service d'authentification
app.use('/auth', async (req, res) => {
    const response = await axios.post('http://localhost:4000/auth' + req.path, req.body);
    res.json(response.data);
});

app.post('/register', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:4000/register', req.body, {
            headers: req.headers
        });
        res.status(response.status).json(response.data);
    } catch (err) {
        console.error("Erreur /register POST:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
    }
});

app.post('/login', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:4000/login', req.body, {
            headers: req.headers
        });
        res.status(response.status).json(response.data);
    } catch (err) {
        console.error("Erreur /login POST:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
    }
});

app.get('/loans', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:6000/loans', {
            headers: req.headers
        });
        res.json(response.data);
    } catch (err) {
        console.error("Erreur /loans GET:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json({ error: err.message });
    }
});

app.get('/loans/:id', async (req, res) => {
    try {
        const response = await axios.get(`http://localhost:6000/loans/${req.params.id}`, {
            headers: req.headers
        });
        res.json(response.data);
    } catch (err) {
        console.error("Erreur /loans/:id GET:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json(err.response?.data || { error: err.message });
    }
});


app.post('/loans', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:6000/loans', req.body, {
            headers: req.headers
        });
        res.json(response.data);
    } catch (err) {
        console.error("Erreur /loans POST:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json({ error: err.message });
    }
});


app.get('/paiements', async (req, res) => {
    try {
        const response = await axios.get('http://localhost:5000/paiements', {
            headers: req.headers
        });
        res.json(response.data);
    } catch (err) {
        console.error("Erreur /paiements GET:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json({ error: err.message });
    }
});

app.post('/paiements', async (req, res) => {
    try {
        const response = await axios.post('http://localhost:5000/paiements', req.body, {
            headers: req.headers
        });
        res.json(response.data);
    } catch (err) {
        console.error("Erreur /paiements POST:", err.response?.data || err.message);
        res.status(err.response?.status || 500).json({ error: err.message });
    }
});

app.listen(3000, () => {
    console.log("✅ API Gateway démarré sur http://localhost:3000");
});

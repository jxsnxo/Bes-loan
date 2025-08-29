const express = require('express');
const bodyParser = require('body-parser');
const payRoutes = require('./routes/paymentRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/paiements', payRoutes);

app.listen(5000, () => {
    console.log("✅ Payment Service démarré sur http://localhost:5000");
});



const express = require('express');
const bodyParser = require('body-parser');
const loanRoutes = require('./routes/loanRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/loans', loanRoutes);

app.listen(6000, () => {
    console.log("✅ Loan Service démarré sur http://localhost:6000");
});


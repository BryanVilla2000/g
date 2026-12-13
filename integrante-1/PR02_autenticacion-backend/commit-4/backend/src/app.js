const express = require('express');
const cors = require('cors');
const config = require('./config/config');
const { noEncontrado, manejadorErrores } = require('./middleware/errores');
const authRutas = require('./routes/auth');

const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: config.FRONTEND_URL }));
app.use(express.json({ limit: '10kb' }));

// rutas
app.use('/api/auth', authRutas);

app.use(noEncontrado);
app.use(manejadorErrores);

module.exports = app;

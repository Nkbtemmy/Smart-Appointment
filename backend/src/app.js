
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');
const appointmentRoutes = require('./routes/appointments');

const swaggerDocs = require("./config/swagger");

const app = express();
app.use(cors());
app.use(bodyParser.json());

swaggerDocs(app);

app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true }));

module.exports = app;

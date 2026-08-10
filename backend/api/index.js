const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Load routes
app.use('/api/payments', require('./initiate'));
app.use('/api/payments', require('./status'));

module.exports = app;

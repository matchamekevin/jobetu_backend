const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const passwordRoutes = require('./routes/otpForgotPassword.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Auth routes (inclut OTP d'inscription)
app.use('/api/auth', authRoutes);
// User routes
app.use('/api/user', userRoutes);
// Password reset routes (inclut OTP de reset)
app.use('/api/password', passwordRoutes);

// 404
app.use((req, res) => res.status(404).json({ error: 'Route non trouvée' }));

module.exports = app;

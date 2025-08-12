const express = require('express');
const router = express.Router();
const passwordController = require('../controllers/password.controller');

// Mot de passe oublié
router.post('/forgot', passwordController.forgotPassword);
router.post('/verify-otp', passwordController.verifyResetOtp);
router.post('/reset', passwordController.resetPassword);

module.exports = router;

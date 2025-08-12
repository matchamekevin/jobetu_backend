const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const otpController = require('../controllers/otp.controller');
const auth = require('../middlewares/auth.middleware');

// Authentification
router.post('/register', authController.register);
router.post('/login', authController.login);

// OTP pour vérification d'inscription
router.post('/verify-otp', otpController.verifyOtp);
router.post('/resend-otp', otpController.resendOtp);

// Route protégée
router.get('/me', auth, (req, res) => {
  res.json({ message: 'Accès autorisé', userId: req.user.id });
});

module.exports = router;

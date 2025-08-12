const express = require('express');
const router = express.Router();
const otpController = require('../controllers/otp.controller');

// OTP pour vérification d'inscription
router.post('/send', otpController.sendOtp); // inscription
router.post('/verify', otpController.verifyOtp);
router.post('/resend', otpController.resendOtp);

module.exports = router;

const Otp = require('../models/otp.model');
const User = require('../models/user.model');
const { generateOtp, sendOtpMail } = require('../utils/otp');

// Génère et envoie un OTP pour inscription ou reset
exports.sendOtp = async (req, res) => {
  const { email, type } = req.body;
  if (!email || !type) return res.status(400).json({ error: 'Email et type requis' });
  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min
  await Otp.create({ email, otp, type, expiresAt });
  await sendOtpMail(email, otp);
  res.json({ message: 'OTP envoyé' });
};

// Vérifie l'OTP et active le compte ou autorise le reset
exports.verifyOtp = async (req, res) => {
  const { email, otp, type } = req.body;
  if (!email || !otp || !type) return res.status(400).json({ error: 'Champs requis' });
  const found = await Otp.findValid(email, otp, type);
  if (!found) return res.status(400).json({ error: 'OTP invalide ou expiré' });
  await Otp.markUsed(found.id);
  if (type === 'signup') {
    // Active le compte
    await User.verifyEmail(email);
  }
  res.json({ message: 'OTP validé' });
};

// Renvoyer un OTP
exports.resendOtp = async (req, res) => {
  const { email, type } = req.body;
  if (!email || !type) return res.status(400).json({ error: 'Email et type requis' });
  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await Otp.create({ email, otp, type, expiresAt });
  await sendOtpMail(email, otp);
  res.json({ message: 'OTP renvoyé' });
};

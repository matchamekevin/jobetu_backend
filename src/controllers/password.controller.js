const Otp = require('../models/otp.model');
const User = require('../models/user.model');
const { generateOtp, sendOtpMail } = require('../utils/otp');
const bcrypt = require('bcrypt');

// Demande de reset : envoie un OTP
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email requis' });
  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await Otp.create({ email, otp, type: 'reset', expiresAt });
  await sendOtpMail(email, otp);
  res.json({ message: 'OTP envoyé pour réinitialisation' });
};

// Vérifie l'OTP pour reset
exports.verifyResetOtp = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ error: 'Champs requis' });
  const found = await Otp.findValid(email, otp, 'reset');
  if (!found) return res.status(400).json({ error: 'OTP invalide ou expiré' });
  await Otp.markUsed(found.id);
  res.json({ message: 'OTP validé, vous pouvez changer le mot de passe' });
};

// Change le mot de passe après OTP
exports.resetPassword = async (req, res) => {
  const { email, otp, password, passwordConfirm } = req.body;
  if (!email || !otp || !password || !passwordConfirm) return res.status(400).json({ error: 'Champs requis' });
  if (password !== passwordConfirm) return res.status(400).json({ error: 'La confirmation du mot de passe ne correspond pas' });
  if (password.length < 8) return res.status(400).json({ error: 'Mot de passe trop court (min 8 caractères)' });
  const found = await Otp.findValid(email, otp, 'reset');
  if (!found) return res.status(400).json({ error: 'OTP invalide ou expiré' });
  await Otp.markUsed(found.id);
  const hash = await bcrypt.hash(password, 10);
  await User.updatePasswordByEmail(email, hash);
  res.json({ message: 'Mot de passe réinitialisé' });
};

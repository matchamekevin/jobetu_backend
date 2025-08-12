// Service d'authentification : logique métier (UUID)
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const OTP = require('../models/otp.model');
const { sendOtpMail } = require('../utils/otp');

function normalizeTgPhone(input) {
  if (!input) return null;
  let s = String(input).replace(/\D+/g, '');
  if (s.startsWith('00228')) s = s.slice(5);
  else if (s.startsWith('228')) s = s.slice(3);
  if (s.length === 8) return `+228${s}`;
  return null;
}

function isValidEmail(email) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function register({ phone, email, fullName, password, passwordConfirm }) {
  if (!phone || !email || !fullName || !password || !passwordConfirm) {
    throw new Error('Champs requis manquants');
  }
  const normalizedPhone = normalizeTgPhone(phone);
  if (!normalizedPhone) throw new Error('Numéro de téléphone togolais invalide');
  if (!isValidEmail(email)) throw new Error('Email invalide');
  if (password.length < 8) throw new Error('Mot de passe trop court (min 8 caractères)');
  if (password !== passwordConfirm) throw new Error('La confirmation du mot de passe ne correspond pas');
  const exist = await User.exists(email, normalizedPhone);
  if (exist) throw new Error('Utilisateur déjà inscrit (email ou téléphone)');
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, phone: normalizedPhone, hash, fullName });
  
  // Générer et envoyer l'OTP pour vérification
  const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
  await OTP.create({ email, otp: otpCode, type: 'registration' });
  await sendOtpMail(email, otpCode);
  
  return user;
}

async function login({ fullName, phone, password }) {
  let user = null;
  if (fullName) user = await User.findByFullName(fullName);
  else if (phone) user = await User.findByPhone(normalizeTgPhone(phone));
  if (!user) throw new Error('Identifiants invalides');
  if (!user.verify) throw new Error('Compte non vérifié. Vérifiez votre email.');
  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) throw new Error('Identifiants invalides');
  // id est un UUID, on le met dans le token
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
  return { token, user };
}

module.exports = { register, login };

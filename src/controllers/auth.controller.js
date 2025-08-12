const authService = require('../services/auth.service');
const User = require('../models/user.model');

const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    // Génère un token JWT à l'inscription
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
    res.status(201).json({ message: 'Inscription réussie', user, token });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { token, user } = await authService.login(req.body);
    res.json({ message: 'Connexion réussie', token, user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
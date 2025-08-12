const User = require('../models/user.model');
const bcrypt = require('bcrypt');
const { normalizeTgPhone, isValidEmail } = require('../utils/validation');

exports.updateProfile = async (req, res) => {
  const userId = req.user.id;
  const { fullName, password, passwordConfirm } = req.body;

  try {
    if (!fullName && !password && !passwordConfirm) {
      return res.status(400).json({ error: 'Aucune donnée à mettre à jour' });
    }
    let hash = undefined;
    if (password || passwordConfirm) {
      if (!password || !passwordConfirm) {
        return res.status(400).json({ error: 'Veuillez fournir et confirmer le nouveau mot de passe' });
      }
      if (password !== passwordConfirm) {
        return res.status(400).json({ error: 'La confirmation du mot de passe ne correspond pas' });
      }
      if (password.length < 8) {
        return res.status(400).json({ error: 'Mot de passe trop court (min 8 caractères)' });
      }
      hash = await bcrypt.hash(password, 10);
    }
    // Mise à jour partielle
    const updated = await User.updateProfilePatch({
      id: userId,
      fullName,
      hash
    });
    // Ne jamais retourner le hash du mot de passe dans la réponse
    const { password_hash, ...userResponse } = updated;
    res.json({ message: 'Profil mis à jour', user: userResponse });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

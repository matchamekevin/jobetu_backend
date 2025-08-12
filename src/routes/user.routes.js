const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');

// Route PATCH pour modifier partiellement le profil utilisateur connecté
router.patch('/me', auth, userController.updateProfile);

module.exports = router;

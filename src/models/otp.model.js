const db = require('../config/db');

const Otp = {
  async create({ email, otp, type, expiresAt }) {
    // Si pas d'expiration fournie, on met 10 minutes par défaut
    const expiry = expiresAt || new Date(Date.now() + 10 * 60 * 1000);
    return db.one(
      'INSERT INTO otps (email, otp, type, expires_at) VALUES ($1, $2, $3, $4) RETURNING *',
      [email, otp, type, expiry]
    );
  },
  async findValid(email, otp, type) {
    return db.oneOrNone(
      `SELECT * FROM otps
       WHERE email = $1 AND otp = $2 AND type = $3 AND isused = FALSE AND expires_at > NOW()`,
      [email, otp, type]
    );
  },
  async markUsed(id) {
    return db.none('UPDATE otps SET isused = TRUE WHERE id = $1', [id]);
  },
  async latest(email, type) {
    return db.oneOrNone(
      `SELECT * FROM otps WHERE email = $1 AND type = $2 ORDER BY created_at DESC LIMIT 1`,
      [email, type]
    );
  }
};

module.exports = Otp;

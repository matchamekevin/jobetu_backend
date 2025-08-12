// Modèle utilisateur pour PostgreSQL (UUID)
const db = require('../config/db');

const User = {
  async findByEmail(email) {
    return db.oneOrNone('SELECT * FROM users WHERE email = $1', [email]);
  },
  async findByPhone(phone) {
    return db.oneOrNone('SELECT * FROM users WHERE phone_number = $1', [phone]);
  },
  async findByFullName(fullName) {
    return db.oneOrNone('SELECT * FROM users WHERE full_name = $1', [fullName]);
  },
  async exists(email, phone) {
    return db.oneOrNone('SELECT id FROM users WHERE email = $1 OR phone_number = $2', [email, phone]);
  },
  async create({ email, phone, hash, fullName }) {
    return db.one(
      'INSERT INTO users (email, phone_number, password_hash, full_name, verify) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, phone_number, full_name, verify, created_at, updated_at',
      [email, phone, hash, fullName, false]
    );
  },
  async findById(id) {
    return db.oneOrNone('SELECT id, email, phone_number, full_name, verify, created_at, updated_at FROM users WHERE id = $1', [id]);
  },
  // Mise à jour partielle : seul fullName et/ou mot de passe
  async updateProfilePatch({ id, fullName, hash }) {
    let set = [];
    let values = [];
    let idx = 1;
    if (fullName) {
      set.push(`full_name = $${idx++}`);
      values.push(fullName);
    }
    if (hash) {
      set.push(`password_hash = $${idx++}`);
      values.push(hash);
    }
    if (set.length === 0) throw new Error('Aucune donnée à mettre à jour');
    set.push(`updated_at = NOW()`);
    values.push(id);
    const sql = `UPDATE users SET ${set.join(', ')} WHERE id = $${idx} RETURNING id, email, phone_number, full_name, verify, created_at, updated_at`;
    return db.one(sql, values);
  },
  async verifyEmail(email) {
    return db.none('UPDATE users SET verify = TRUE WHERE email = $1', [email]);
  },
  async updatePasswordByEmail(email, hash) {
    return db.none('UPDATE users SET password_hash = $1, updated_at = NOW() WHERE email = $2', [hash, email]);
  }
};

module.exports = User;

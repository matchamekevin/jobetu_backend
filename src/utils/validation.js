// Fonctions utilitaires de validation (UUID compatible)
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

module.exports = { normalizeTgPhone, isValidEmail };

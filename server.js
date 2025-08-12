// const express = require('express');
// const app = express();
// const PORT = 3000;

// // Middleware pour parser le JSON
// app.use(express.json());

// // Route GET simple
// app.get('/', (req, res) => {
//   res.send('Bienvenue sur l\'API Node.js !');
// });

// // Exemple de route API
// app.get('/api/users', (req, res) => {
//   res.json([{ id: 1, nom: 'Kev' }, { id: 2, nom: 'Zèk' }]);
// });

// // Démarrage du serveur
// app.listen(PORT, () => {
//   console.log(`Serveur en écoute sur http://localhost:${PORT}`);
// });





require('dotenv').config();
const app = require('./src/app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Serveur en écoute sur http://localhost:${PORT}`);
});

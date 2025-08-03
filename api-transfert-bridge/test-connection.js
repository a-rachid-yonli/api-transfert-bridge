const pool = require('./db');

// Test de connexion à la base de données PostgreSQL
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    // Affiche une erreur si la connexion échoue
    console.error('Erreur connexion DB:', err);
  } else {
    // Affiche la date/heure du serveur si la connexion réussit
    console.log('Connexion OK, heure serveur:', res.rows[0]);
  }
  // Ferme le pool de connexions après le test
  pool.end();
});
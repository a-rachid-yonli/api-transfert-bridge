const bcrypt = require('bcryptjs');

const password = '@TransfertNiger24!';
bcrypt.hash(password, 10, (err, hash) => {
  if (err) throw err;
  console.log('Hash généré:', hash);
});

require('dotenv').config();
const { sequelize } = require('./src/models');
const { createApp } = require('./src/app');

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET belum diisi di .env');
    // Hanya authenticate. JANGAN sync({ force/alter }) pada database bersama.
    await sequelize.authenticate();
    console.log('Koneksi database berhasil.');

    const app = await createApp();
    app.listen(PORT, () => console.log(`GraphQL siap di http://localhost:${PORT}/graphql`));
  } catch (err) {
    console.error('Gagal menjalankan server:', err.message);
    process.exit(1);
  }
})();

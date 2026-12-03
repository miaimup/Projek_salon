
require('dotenv').config();

const { sequelize } = require('./src/models');
const { createApp } = require('./src/app');

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    console.log('1. Memeriksa konfigurasi JWT...');

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET belum diisi di file .env');
    }

    console.log('2. Menghubungkan database...');

    await sequelize.authenticate();

    console.log('Koneksi database berhasil.');

    console.log('3. Membuat aplikasi Express dan GraphQL...');

    const app = await createApp();

    app.listen(PORT, () => {
      console.log(`GraphQL siap di http://localhost:${PORT}/graphql`);
    });

  } catch (err) {
    console.error('\n========== DETAIL ERROR ==========');
    console.error(err);
    console.error('==================================\n');

    if (err.stack) {
      console.error(err.stack);
    }

    process.exit(1);
  }
})();

// Membuat akun ADMIN pertama. Jalankan: npm run create-admin
require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User, Login } = require('../src/models');

(async () => {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD;
  if (!password) { console.error('ADMIN_PASSWORD belum diisi di .env'); process.exit(1); }
  try {
    await sequelize.authenticate();
    if (await Login.findOne({ where: { username } })) {
      console.log(`Username "${username}" sudah ada. Tidak ada perubahan.`);
    } else {
      await sequelize.transaction(async (t) => {
        const user = await User.create(
          { nama: process.env.ADMIN_NAMA || 'Administrator', no_wa: process.env.ADMIN_WA || '-' },
          { transaction: t }
        );
        await Login.create(
          { id_user: user.id_user, username, password_hash: await bcrypt.hash(password, 10), role: 'ADMIN' },
          { transaction: t }
        );
      });
      console.log(`Akun ADMIN "${username}" berhasil dibuat.`);
    }
  } catch (e) {
    console.error('Gagal:', e.message);
  } finally {
    await sequelize.close();
  }
})();

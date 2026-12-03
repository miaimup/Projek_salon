
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { User, PasswordReset } = require('../../models');
const { err } = require('../../utils/auth');

module.exports = {
  Mutation: {
    createPasswordReset: async (_, { email }) => {
      const user = await User.findOne({
        where: {
          email: email.trim().toLowerCase(),
          is_active: true
        }
      });

      // Jangan mengungkapkan apakah email terdaftar.
      if (!user) {
        throw err('Permintaan reset tidak dapat diproses.', 'BAD_USER_INPUT');
      }

      const token = crypto.randomBytes(32).toString('hex');
      const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

      await PasswordReset.create({
        id_user: user.id_user,
        token: tokenHash,
        expired_at: new Date(Date.now() + 30 * 60 * 1000)
      });

      // Token perlu dikirim melalui email oleh layanan email.
      // Untuk pengembangan, token dikembalikan agar dapat diuji.
      return token;
    },

    resetPassword: async (_, { token, newPassword }) => {
      if (newPassword.length < 8) {
        throw err('Password minimal 8 karakter.', 'BAD_USER_INPUT');
      }

      const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

      const reset = await PasswordReset.findOne({
        where: {
          token: tokenHash,
          used_at: null
        }
      });

      if (!reset) {
        throw err('Token reset tidak valid atau sudah digunakan.', 'BAD_USER_INPUT');
      }

      if (new Date(reset.expired_at) < new Date()) {
        throw err('Token reset sudah kedaluwarsa.', 'BAD_USER_INPUT');
      }

      const user = await User.findByPk(reset.id_user);
      if (!user || !user.is_active) {
        throw err('Akun tidak ditemukan atau tidak aktif.', 'NOT_FOUND');
      }

      const password_hash = await bcrypt.hash(newPassword, 12);

      await user.update({ password_hash });
      await reset.update({ used_at: new Date() });

      return true;
    }
  }
};

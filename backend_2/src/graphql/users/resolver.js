
const bcrypt = require('bcryptjs');

const {
  sequelize,
  User,
  RegistrationOtp
} = require('../../models');

const {
  signToken,
  requireAuth,
  requireRole,
  err
} = require('../../utils/auth');

const {
  generateOtp,
  hashOtp,
  verifyOtp
} = require('../../utils/registrationOtp');

const sendRegistrationOtp = require('../../utils/registrationEmail');

module.exports = {
  Query: {
    users: async (_, __, ctx) => {
      requireRole(ctx, 'admin');

      return User.findAll({
        attributes: { exclude: ['password_hash'] }
      });
    },

    me: async (_, __, ctx) => {
      const user = requireAuth(ctx);

      return User.findByPk(user.id_user, {
        attributes: { exclude: ['password_hash'] }
      });
    },

    user: async (_, { id }, ctx) => {
      requireRole(ctx, 'admin');

      return User.findByPk(id, {
        attributes: { exclude: ['password_hash'] }
      });
    }
  },

  Mutation: {

    // =====================================
    // REQUEST REGISTRATION OTP
    // =====================================

    requestRegistrationOtp: async (_, args) => {
      const nama = args.nama.trim();
      const email = args.email.trim().toLowerCase();
      const no_wa = args.no_wa?.trim() || null;

      if (!nama || !email || !args.password) {
  throw err('Semua data wajib diisi.', 'BAD_USER_INPUT');
      }

      if (nama.length < 2) {
  throw err('Nama minimal 2 karakter.', 'BAD_USER_INPUT');
      }

const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!emailValid) {
  throw err('Format email tidak valid.', 'BAD_USER_INPUT');
      }

      if (args.password.length < 8) {
  throw err('Password minimal 8 karakter.', 'BAD_USER_INPUT');
      }

      if (args.password.length > 72) {
  throw err('Password maksimal 72 karakter.', 'BAD_USER_INPUT');
    }

      // Periksa apakah email sudah terdaftar
      const existingUser = await User.findOne({
        where: { email }
      });

      if (existingUser) {
        throw err('Email sudah terdaftar.', 'BAD_USER_INPUT');
      }

      // Periksa OTP sebelumnya
      const existingOtp = await RegistrationOtp.findOne({
        where: { email }
      });

      // Jeda pengiriman ulang 20 detik
      if (existingOtp && existingOtp.last_sent_at) {
          const elapsed =
              Date.now() - new Date(existingOtp.last_sent_at).getTime();

        if (elapsed < 20000) {
            throw err(
              'Tunggu 20 detik sebelum meminta OTP baru.',
              'BAD_USER_INPUT'
            );
        }
    }

      // Buat OTP dan hash password
      const otp = generateOtp();
      const otp_hash = hashOtp(otp);
      const password_hash = await bcrypt.hash(args.password, 12);

      const expires_at = new Date(Date.now() + 5 * 60 * 1000);

      // Simpan atau perbarui data pendaftaran sementara
      if (existingOtp) {
        await existingOtp.update({
          nama,
          no_wa,
          password_hash,
          otp_hash,
          expires_at,
          attempts: 0,
          last_sent_at: new Date()
        });
      } else {
        await RegistrationOtp.create({
          nama,
          email,
          no_wa,
          password_hash,
          otp_hash,
          expires_at,
          attempts: 0,
          last_sent_at: new Date()
        });
      }

      // Kirim OTP ke email pelanggan
      try {
  await sendRegistrationOtp(email, otp);
} catch (error) {
  console.error('Gagal mengirim OTP:', error.message);

  throw err(
    'Email OTP gagal dikirim. Silakan coba lagi.',
    'INTERNAL_SERVER_ERROR'
  );
}

      return true;
    },

    // =====================================
    // VERIFY REGISTRATION OTP
    // =====================================

    verifyRegistrationOtp: async (_, { email, otp }) => {
      email = email.trim().toLowerCase();

      if (!/^\d{6}$/.test(otp)) {
        throw err('Kode OTP harus terdiri dari 6 digit.', 'BAD_USER_INPUT');
      }

      let result = null;
      let verificationError = null;

      await sequelize.transaction(async (transaction) => {
        const pending = await RegistrationOtp.findOne({
          where: { email },
          transaction,
          lock: transaction.LOCK.UPDATE
        });

        if (!pending) {
          verificationError = 'Data pendaftaran tidak ditemukan.';
          return;
        }

        // Maksimal 5 percobaan
        if (pending.attempts >= 5) {
  await pending.destroy({ transaction });

  verificationError =
    'Batas percobaan OTP tercapai. Silakan minta OTP baru.';
  return;
}

        // Periksa masa berlaku OTP
        if (new Date(pending.expires_at).getTime() < Date.now()) {
          await pending.destroy({ transaction });
          verificationError =
            'Kode OTP sudah kedaluwarsa. Silakan minta OTP baru.';
          return;
        }

        // Periksa kode OTP
        if (!verifyOtp(otp, pending.otp_hash)) {
          await pending.increment('attempts', { transaction });

          verificationError = 'Kode OTP salah.';
          return;
        }

        // Periksa kembali apakah email sudah digunakan
        const existingUser = await User.findOne({
          where: { email },
          transaction
        });

        if (existingUser) {
          await pending.destroy({ transaction });
          verificationError = 'Email sudah terdaftar.';
          return;
        }

        // Buat akun setelah OTP benar
        const user = await User.create({
          nama: pending.nama,
          email: pending.email,
          no_wa: pending.no_wa,
          password_hash: pending.password_hash,
          role: 'customer'
        }, { transaction });

        // Hapus data OTP setelah berhasil
        await pending.destroy({ transaction });

        result = {
          token: signToken(user),
          user
        };
      });

      if (verificationError) {
        throw err(verificationError, 'BAD_USER_INPUT');
      }

      return result;
    },

    // =====================================
    // LOGIN
    // =====================================

    login: async (_, { email, password }) => {
      const user = await User.findOne({
        where: {
          email: email.trim().toLowerCase()
        }
      });

      if (!user || !user.is_active) {
        throw err('Email atau password salah.', 'UNAUTHENTICATED');
      }

      const valid = await bcrypt.compare(
        password,
        user.password_hash
      );

      if (!valid) {
        throw err('Email atau password salah.', 'UNAUTHENTICATED');
      }

      return {
        token: signToken(user),
        user
      };
    },

    // =====================================
    // UPDATE USER
    // =====================================

    updateUser: async (_, args, ctx) => {
      const user = requireAuth(ctx);

      await user.update({
        nama: args.nama ?? user.nama,
        no_wa: args.no_wa ?? user.no_wa,
        foto: args.foto ?? user.foto
      });

      return user;
    },

    // =====================================
    // DEACTIVATE USER
    // =====================================

    deactivateUser: async (_, { id }, ctx) => {
      requireRole(ctx, 'admin');

      const user = await User.findByPk(id);

      if (!user) {
        throw err('User tidak ditemukan.', 'NOT_FOUND');
      }

      await user.update({ is_active: false });

      return true;
    }
  }
};

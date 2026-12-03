const bcrypt = require('bcrypt');
const { sequelize, User, Login } = require('../../models');
const { err, signToken, revokeToken, requireAuth, isAdmin, iso } = require('../../utils/auth');

const ROLES = ['ADMIN', 'PELANGGAN'];

module.exports = {
  Query: {
    me: async (_, __, ctx) => requireAuth(ctx),
  },
  Mutation: {
    login: async (_, { username, password }) => {
      const login = await Login.findOne({ where: { username: username.trim() } });
      // pesan sama agar tidak membocorkan username mana yang ada
      const invalid = err('Username atau password salah.', 'UNAUTHENTICATED');
      if (!login) throw invalid;
      if (!(await bcrypt.compare(password, login.password_hash))) throw invalid;
      if (!login.is_active) throw err('Akun tidak aktif. Hubungi admin.', 'FORBIDDEN');
      return { token: signToken(login), login };
    },
    logout: async (_, __, ctx) => {
      requireAuth(ctx);
      revokeToken(ctx.token);
      return true;
    },
    buatAkun: async (_, { input }, ctx) => {
      const username = input.username.trim();
      if (username.length < 3) throw err('Username minimal 3 karakter.', 'BAD_USER_INPUT');
      if (input.password.length < 6) throw err('Password minimal 6 karakter.', 'BAD_USER_INPUT');
      if (!input.nama.trim() || !input.no_wa.trim()) throw err('Nama dan nomor WhatsApp wajib diisi.', 'BAD_USER_INPUT');

      let role = 'PELANGGAN';
      if (input.role && isAdmin(ctx)) {
        role = input.role.toUpperCase();
        if (!ROLES.includes(role)) throw err(`Role tidak valid. Pilihan: ${ROLES.join(', ')}.`, 'BAD_USER_INPUT');
      }
      if (await Login.findOne({ where: { username } })) throw err('Username sudah digunakan.', 'BAD_USER_INPUT');

      const password_hash = await bcrypt.hash(input.password, 10);
      return sequelize.transaction(async (t) => {
        const user = await User.create(
          { nama: input.nama.trim(), no_wa: input.no_wa.trim(), alamat_tempat_tinggal: input.alamat_tempat_tinggal },
          { transaction: t }
        );
        return Login.create({ id_user: user.id_user, username, password_hash, role }, { transaction: t });
      });
    },
  },
  Login: {
    created_at: (p) => iso(p.created_at),
    updated_at: (p) => iso(p.updated_at),
    user: (p) => User.findByPk(p.id_user),
  },
};

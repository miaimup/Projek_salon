const { User, Login, Booking } = require('../../models');
const { err, requireAuth, requireRole, isAdmin, iso } = require('../../utils/auth');

const canAccess = (ctx, id) => isAdmin(ctx) || String(ctx.login.id_user) === String(id);

module.exports = {
  Query: {
    users: async (_, __, ctx) => {
      requireRole(ctx, 'ADMIN');
      return User.findAll({ order: [['id_user', 'ASC']] });
    },
    userById: async (_, { id }, ctx) => {
      requireAuth(ctx);
      if (!canAccess(ctx, id)) throw err('Anda tidak memiliki hak akses.', 'FORBIDDEN');
      return User.findByPk(id);
    },
  },
  Mutation: {
    tambahUser: async (_, { input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      if (!input.nama.trim() || !input.no_wa.trim()) throw err('Nama dan nomor WhatsApp wajib diisi.', 'BAD_USER_INPUT');
      return User.create(input);
    },
    updateUser: async (_, { id, input }, ctx) => {
      requireAuth(ctx);
      if (!canAccess(ctx, id)) throw err('Anda tidak memiliki hak akses.', 'FORBIDDEN');
      const user = await User.findByPk(id);
      if (!user) throw err('Pelanggan tidak ditemukan.', 'NOT_FOUND');
      await user.update(input);
      return user;
    },
    deleteUser: async (_, { id }, ctx) => {
      requireRole(ctx, 'ADMIN');
      if (String(ctx.login.id_user) === String(id)) throw err('Tidak dapat menghapus akun sendiri.', 'BAD_USER_INPUT');
      const user = await User.findByPk(id);
      if (!user) throw err('Pelanggan tidak ditemukan.', 'NOT_FOUND');
      await user.destroy(); // logins & bookings ikut terhapus (ON DELETE CASCADE di DB)
      return true;
    },
  },
  User: {
    created_at: (p) => iso(p.created_at),
    login: (p, _, ctx) => (isAdmin(ctx) || canAccess(ctx, p.id_user) ? Login.findOne({ where: { id_user: p.id_user } }) : null),
    bookings: (p, _, ctx) => (canAccess(ctx, p.id_user) ? Booking.findAll({ where: { id_user: p.id_user } }) : []),
  },
};

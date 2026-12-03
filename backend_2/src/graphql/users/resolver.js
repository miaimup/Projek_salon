
const bcrypt = require('bcryptjs');
const { User } = require('../../models');
const {
  signToken,
  requireAuth,
  requireRole,
  err
} = require('../../utils/auth');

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
    register: async (_, args) => {
      const email = args.email.trim().toLowerCase();

      const existing = await User.findOne({ where: { email } });
      if (existing) throw err('Email sudah terdaftar.', 'BAD_USER_INPUT');

      const password_hash = await bcrypt.hash(args.password, 12);

      const user = await User.create({
        nama: args.nama,
        email,
        no_wa: args.no_wa || null,
        password_hash,
        role: 'customer'
      });

      return {
        token: signToken(user),
        user
      };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({
        where: { email: email.trim().toLowerCase() }
      });

      if (!user || !user.is_active) {
        throw err('Email atau password salah.', 'UNAUTHENTICATED');
      }

      const valid = await bcrypt.compare(password, user.password_hash);
      if (!valid) {
        throw err('Email atau password salah.', 'UNAUTHENTICATED');
      }

      return {
        token: signToken(user),
        user
      };
    },

    updateUser: async (_, args, ctx) => {
      const user = requireAuth(ctx);

      await user.update({
        nama: args.nama ?? user.nama,
        no_wa: args.no_wa ?? user.no_wa,
        foto: args.foto ?? user.foto
      });

      return user;
    },

    deactivateUser: async (_, { id }, ctx) => {
      requireRole(ctx, 'admin');

      const user = await User.findByPk(id);
      if (!user) throw err('User tidak ditemukan.', 'NOT_FOUND');

      await user.update({ is_active: false });
      return true;
    }
  }
};

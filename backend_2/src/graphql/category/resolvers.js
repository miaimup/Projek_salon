const { Category, Service, Outfit, Booking } = require('../../models');
const { err, requireAuth, requireRole } = require('../../utils/auth');

module.exports = {
  Query: {
    categories: (_, __, ctx) => (requireAuth(ctx), Category.findAll({ order: [['id_category', 'ASC']] })),
    categoryById: (_, { id }, ctx) => (requireAuth(ctx), Category.findByPk(id)),
  },
  Mutation: {
    tambahCategory: async (_, { input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      if (!input.nama_category.trim()) throw err('Nama kategori wajib diisi.', 'BAD_USER_INPUT');
      return Category.create(input);
    },
    updateCategory: async (_, { id, input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await Category.findByPk(id);
      if (!row) throw err('Kategori tidak ditemukan.', 'NOT_FOUND');
      await row.update(input);
      return row;
    },
    deleteCategory: async (_, { id }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await Category.findByPk(id);
      if (!row) throw err('Kategori tidak ditemukan.', 'NOT_FOUND');
      const [s, o, b] = await Promise.all([
        Service.count({ where: { id_category: id } }),
        Outfit.count({ where: { id_category: id } }),
        Booking.count({ where: { id_category: id } }),
      ]);
      if (s + o + b > 0) {
        throw err(`Kategori masih digunakan (services: ${s}, outfits: ${o}, bookings: ${b}) sehingga tidak dapat dihapus.`, 'CONFLICT');
      }
      await row.destroy();
      return true;
    },
  },
  Category: {
    services: (p) => Service.findAll({ where: { id_category: p.id_category } }),
    outfits: (p) => Outfit.findAll({ where: { id_category: p.id_category } }),
  },
};

const { Service, Category } = require('../../models');
const { err, requireAuth, requireRole } = require('../../utils/auth');

async function checkInput(input) {
  if (input.harga != null && input.harga < 0) throw err('Harga tidak boleh negatif.', 'BAD_USER_INPUT');
  if (input.id_category && !(await Category.findByPk(input.id_category))) throw err('Kategori tidak ditemukan.', 'BAD_USER_INPUT');
}

module.exports = {
  Query: {
    services: (_, { id_category }, ctx) => {
      requireAuth(ctx);
      return Service.findAll({ where: id_category ? { id_category } : {}, order: [['id_service', 'ASC']] });
    },
    serviceById: (_, { id }, ctx) => (requireAuth(ctx), Service.findByPk(id)),
  },
  Mutation: {
    tambahService: async (_, { input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      await checkInput(input);
      return Service.create(input);
    },
    updateService: async (_, { id, input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await Service.findByPk(id);
      if (!row) throw err('Layanan tidak ditemukan.', 'NOT_FOUND');
      await checkInput(input);
      await row.update(input);
      return row;
    },
    deleteService: async (_, { id }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await Service.findByPk(id);
      if (!row) throw err('Layanan tidak ditemukan.', 'NOT_FOUND');
      await row.destroy(); // booking terkait: id_service => NULL (ON DELETE SET NULL)
      return true;
    },
  },
  Service: {
    harga: (p) => Number(p.harga),
    category: (p) => Category.findByPk(p.id_category),
  },
};

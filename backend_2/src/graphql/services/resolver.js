
const { Service } = require('../../models');
const { requireRole, err } = require('../../utils/auth');

module.exports = {
  Query: {
    services: () => Service.findAll({
      where: { is_active: true },
      order: [['id_service', 'ASC']]
    }),

    service: (_, { id }) => Service.findByPk(id)
  },

  Mutation: {
    createService: async (_, args, ctx) => {
      requireRole(ctx, 'admin');
      return Service.create(args);
    },

    updateService: async (_, { id, ...args }, ctx) => {
      requireRole(ctx, 'admin');

      const service = await Service.findByPk(id);
      if (!service) throw err('Layanan tidak ditemukan.', 'NOT_FOUND');

      await service.update(args);
      return service;
    },

    deleteService: async (_, { id }, ctx) => {
      requireRole(ctx, 'admin');

      const service = await Service.findByPk(id);
      if (!service) throw err('Layanan tidak ditemukan.', 'NOT_FOUND');

      // Soft delete: data tidak dihapus dari database.
      await service.update({ is_active: false });
      return true;
    }
  }
};

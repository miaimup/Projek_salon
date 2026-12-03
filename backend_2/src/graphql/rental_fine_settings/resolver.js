
const { RentalFineSetting } = require('../../models');
const { requireRole, err } = require('../../utils/auth');

module.exports = {
  Query: {
    rentalFineSettings: () => RentalFineSetting.findByPk(1)
  },

  Mutation: {
    updateRentalFineSettings: async (_, args, ctx) => {
      requireRole(ctx, 'admin');

      for (const value of Object.values(args)) {
        if (value < 0 || value > 100) {
          throw err('Persentase harus antara 0 sampai 100.', 'BAD_USER_INPUT');
        }
      }

      const [setting] = await RentalFineSetting.findOrCreate({
        where: { id_settings: 1 },
        defaults: { id_settings: 1, ...args }
      });

      await setting.update(args);
      return setting;
    }
  }
};

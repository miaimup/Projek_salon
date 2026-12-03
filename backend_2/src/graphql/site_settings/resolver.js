
const { SiteSetting } = require('../../models');
const { requireRole, err } = require('../../utils/auth');

module.exports = {
  Query: {
    siteSettings: () => SiteSetting.findAll({
      order: [['setting_key', 'ASC']]
    }),

    siteSetting: (_, { key }) => SiteSetting.findByPk(key)
  },

  Mutation: {
    updateSiteSetting: async (_, { key, value }, ctx) => {
      requireRole(ctx, 'admin');

      const [setting] = await SiteSetting.findOrCreate({
        where: { setting_key: key },
        defaults: {
          setting_key: key,
          setting_value: value
        }
      });

      await setting.update({ setting_value: value });
      return setting;
    }
  }
};

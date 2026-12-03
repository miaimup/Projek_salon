const { OutfitSize, Outfit } = require('../../models');
const { err, requireAuth, requireRole } = require('../../utils/auth');

async function checkInput(input) {
  if (input.stok != null && input.stok < 0) throw err('Stok tidak boleh negatif.', 'BAD_USER_INPUT');
  if (input.ukuran != null && !input.ukuran.trim()) throw err('Ukuran wajib diisi.', 'BAD_USER_INPUT');
  if (input.id_outfit && !(await Outfit.findByPk(input.id_outfit))) throw err('Outfit tidak ditemukan.', 'BAD_USER_INPUT');
}

module.exports = {
  Query: {
    outfitSizes: (_, { id_outfit }, ctx) => {
      requireAuth(ctx);
      return OutfitSize.findAll({ where: id_outfit ? { id_outfit } : {}, order: [['id_size', 'ASC']] });
    },
    outfitSizeById: (_, { id }, ctx) => (requireAuth(ctx), OutfitSize.findByPk(id)),
  },
  Mutation: {
    tambahOutfitSize: async (_, { input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      await checkInput(input);
      return OutfitSize.create(input);
    },
    updateOutfitSize: async (_, { id, input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await OutfitSize.findByPk(id);
      if (!row) throw err('Ukuran tidak ditemukan.', 'NOT_FOUND');
      await checkInput(input);
      await row.update(input);
      return row;
    },
    deleteOutfitSize: async (_, { id }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await OutfitSize.findByPk(id);
      if (!row) throw err('Ukuran tidak ditemukan.', 'NOT_FOUND');
      await row.destroy(); // booking terkait: id_size => NULL
      return true;
    },
  },
  OutfitSize: {
    outfit: (p) => Outfit.findByPk(p.id_outfit),
  },
};

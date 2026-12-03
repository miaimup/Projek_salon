const { Outfit, OutfitSize, Category } = require('../../models');
const { err, requireAuth, requireRole } = require('../../utils/auth');

async function checkInput(input) {
  if (input.harga_sewa != null && input.harga_sewa < 0) throw err('Harga sewa tidak boleh negatif.', 'BAD_USER_INPUT');
  if (input.id_category && !(await Category.findByPk(input.id_category))) throw err('Kategori tidak ditemukan.', 'BAD_USER_INPUT');
}

module.exports = {
  Query: {
    outfits: (_, { featured }, ctx) => {
      requireAuth(ctx);
      return Outfit.findAll({ where: featured == null ? {} : { is_featured: featured }, order: [['id_outfit', 'ASC']] });
    },
    outfitById: (_, { id }, ctx) => (requireAuth(ctx), Outfit.findByPk(id)),
  },
  Mutation: {
    tambahOutfit: async (_, { input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      await checkInput(input);
      return Outfit.create(input);
    },
    updateOutfit: async (_, { id, input }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await Outfit.findByPk(id);
      if (!row) throw err('Outfit tidak ditemukan.', 'NOT_FOUND');
      await checkInput(input);
      await row.update(input);
      return row;
    },
    deleteOutfit: async (_, { id }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await Outfit.findByPk(id);
      if (!row) throw err('Outfit tidak ditemukan.', 'NOT_FOUND');
      await row.destroy(); // ukuran ikut terhapus (CASCADE); booking => SET NULL
      return true;
    },
  },
  Outfit: {
    harga_sewa: (p) => Number(p.harga_sewa),
    category: (p) => Category.findByPk(p.id_category),
    sizes: (p) => OutfitSize.findAll({ where: { id_outfit: p.id_outfit }, order: [['id_size', 'ASC']] }),
  },
};

const { Booking, User, Category, Service, Outfit, OutfitSize } = require('../../models');
const { err, requireAuth, requireRole, isAdmin, iso } = require('../../utils/auth');

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

async function validate(data) {
  if (data.tanggal_booking !== undefined) {
    if (!DATE_RE.test(data.tanggal_booking) || isNaN(Date.parse(data.tanggal_booking))) {
      throw err('Format tanggal_booking harus YYYY-MM-DD.', 'BAD_USER_INPUT');
    }
  }
  if (data.id_category && !(await Category.findByPk(data.id_category))) throw err('Kategori tidak ditemukan.', 'BAD_USER_INPUT');
  if (data.id_service && !(await Service.findByPk(data.id_service))) throw err('Layanan tidak ditemukan.', 'BAD_USER_INPUT');
  if (data.id_outfit && !(await Outfit.findByPk(data.id_outfit))) throw err('Outfit tidak ditemukan.', 'BAD_USER_INPUT');
  if (data.id_size) {
    const size = await OutfitSize.findByPk(data.id_size);
    if (!size) throw err('Ukuran tidak ditemukan.', 'BAD_USER_INPUT');
    if (data.id_outfit && String(size.id_outfit) !== String(data.id_outfit)) {
      throw err('Ukuran tidak sesuai dengan outfit yang dipilih.', 'BAD_USER_INPUT');
    }
  }
}

async function loadOwned(id, ctx) {
  const row = await Booking.findByPk(id);
  if (!row) throw err('Pemesanan tidak ditemukan.', 'NOT_FOUND');
  if (!isAdmin(ctx) && row.id_user !== ctx.login.id_user) throw err('Anda tidak memiliki hak akses.', 'FORBIDDEN');
  return row;
}

module.exports = {
  Query: {
    bookings: async (_, { status }, ctx) => {
      requireAuth(ctx);
      const where = {};
      if (!isAdmin(ctx)) where.id_user = ctx.login.id_user; // pelanggan hanya melihat miliknya
      if (status) where.status = status;
      return Booking.findAll({ where, order: [['id_booking', 'DESC']] });
    },
    bookingById: async (_, { id }, ctx) => {
      requireAuth(ctx);
      const row = await Booking.findByPk(id);
      if (row && !isAdmin(ctx) && row.id_user !== ctx.login.id_user) throw err('Anda tidak memiliki hak akses.', 'FORBIDDEN');
      return row;
    },
  },
  Mutation: {
    tambahBooking: async (_, { input }, ctx) => {
      requireAuth(ctx);
      const data = { ...input };
      if (!isAdmin(ctx)) {
        data.id_user = ctx.login.id_user;
        data.status = 'pending';
      } else if (!data.id_user) {
        throw err('ADMIN wajib mengisi id_user.', 'BAD_USER_INPUT');
      } else if (!(await User.findByPk(data.id_user))) {
        throw err('Pelanggan tidak ditemukan.', 'BAD_USER_INPUT');
      }
      if (!data.id_service && !data.id_outfit) throw err('Pilih layanan atau outfit.', 'BAD_USER_INPUT');
      if (data.id_outfit && !data.id_size) throw err('Penyewaan outfit wajib memilih ukuran.', 'BAD_USER_INPUT');
      await validate(data);
      if (data.id_size) {
        const size = await OutfitSize.findByPk(data.id_size);
        if (size.stok <= 0) throw err('Stok ukuran yang dipilih habis.', 'CONFLICT');
      }
      return Booking.create(data);
    },
    updateBooking: async (_, { id, input }, ctx) => {
      requireAuth(ctx);
      const row = await loadOwned(id, ctx);
      const data = { ...input };
      if (!isAdmin(ctx)) {
        // pelanggan hanya boleh membatalkan pemesanan miliknya yang masih pending
        const keys = Object.keys(data).filter((k) => data[k] !== undefined);
        if (keys.length !== 1 || data.status !== 'dibatalkan') throw err('Pelanggan hanya dapat membatalkan pemesanan (status: dibatalkan).', 'FORBIDDEN');
        if (row.status !== 'pending') throw err('Hanya pemesanan berstatus pending yang dapat dibatalkan.', 'CONFLICT');
      }
      await validate({ id_outfit: row.id_outfit, ...data });
      await row.update(data);
      return row;
    },
    deleteBooking: async (_, { id }, ctx) => {
      requireRole(ctx, 'ADMIN');
      const row = await Booking.findByPk(id);
      if (!row) throw err('Pemesanan tidak ditemukan.', 'NOT_FOUND');
      await row.destroy();
      return true;
    },
  },
  Booking: {
    created_at: (p) => iso(p.created_at),
    user: (p, _, ctx) => (isAdmin(ctx) || p.id_user === ctx.login?.id_user ? User.findByPk(p.id_user) : null),
    category: (p) => Category.findByPk(p.id_category),
    service: (p) => (p.id_service ? Service.findByPk(p.id_service) : null),
    outfit: (p) => (p.id_outfit ? Outfit.findByPk(p.id_outfit) : null),
    size: (p) => (p.id_size ? OutfitSize.findByPk(p.id_size) : null),
  },
};


const { Rental, Booking, sequelize } = require('../../models');
const { requireAuth, requireRole, err } = require('../../utils/auth');

const conditions = ['belum_kembali', 'baik', 'rusak', 'hilang'];

module.exports = {
  Query: {
    rentals: async (_, __, ctx) => {
      requireRole(ctx, 'admin');
      return Rental.findAll({
        include: [{ model: Booking, as: 'booking' }],
        order: [['created_at', 'DESC']]
      });
    },

    rental: async (_, { id }, ctx) => {
      const current = requireAuth(ctx);
      const rental = await Rental.findByPk(id, {
        include: [{ model: Booking, as: 'booking' }]
      });

      if (!rental) return null;

      if (current.role !== 'admin' &&
          rental.booking?.id_user !== current.id_user) {
        throw err('Tidak memiliki akses.', 'FORBIDDEN');
      }

      return rental;
    },

    myRental: async (_, __, ctx) => {
      const current = requireAuth(ctx);

      return Rental.findAll({
        include: [{
          model: Booking,
          as: 'booking',
          where: { id_user: current.id_user }
        }],
        order: [['created_at', 'DESC']]
      });
    }
  },

  Mutation: {
    createRental: async (_, args, ctx) => {
      requireRole(ctx, 'admin');

      const booking = await Booking.findByPk(args.id_booking);
      if (!booking) throw err('Booking tidak ditemukan.', 'NOT_FOUND');

      const existing = await Rental.findOne({
        where: { id_booking: args.id_booking }
      });
      if (existing) throw err('Rental untuk booking ini sudah ada.', 'BAD_USER_INPUT');

      return Rental.create({
        ...args,
        kondisi: 'belum_kembali',
        hari_terlambat: 0,
        denda_keterlambatan: 0,
        denda_kondisi: 0,
        denda_total: 0,
        status_denda: 'tidak_ada',
        metode_pembayaran: 'cash'
      });
    },

    returnRental: async (_, args, ctx) => {
      const admin = requireRole(ctx, 'admin');

      if (!['baik', 'rusak', 'hilang'].includes(args.kondisi)) {
        throw err('Kondisi pengembalian tidak valid.', 'BAD_USER_INPUT');
      }

      return sequelize.transaction(async (transaction) => {
        const rental = await Rental.findByPk(args.id_rental, {
          transaction,
          lock: transaction.LOCK.UPDATE
        });

        if (!rental) throw err('Rental tidak ditemukan.', 'NOT_FOUND');
        if (rental.tanggal_kembali) {
          throw err('Rental sudah dikembalikan.', 'BAD_USER_INPUT');
        }

        await rental.update({
          tanggal_kembali: args.tanggal_kembali,
          kondisi: args.kondisi,
          catatan: args.catatan ?? rental.catatan,
          id_admin: admin.id_user
        }, { transaction });

        // Trigger MySQL menghitung denda ketika UPDATE dijalankan.
        // Ambil ulang data setelah trigger selesai.
        await rental.reload({ transaction });

        return rental;
      });
    },

    payRentalFine: async (_, { id_rental, metode_pembayaran }, ctx) => {
      requireRole(ctx, 'admin');

      if (metode_pembayaran !== 'cash') {
        throw err('Metode pembayaran tidak valid.', 'BAD_USER_INPUT');
      }

      const rental = await Rental.findByPk(id_rental);
      if (!rental) throw err('Rental tidak ditemukan.', 'NOT_FOUND');

      if (!rental.tanggal_kembali) {
        throw err('Rental belum dikembalikan.', 'BAD_USER_INPUT');
      }

      if (Number(rental.denda_total) <= 0) {
        throw err('Rental tidak memiliki denda.', 'BAD_USER_INPUT');
      }

      await rental.update({
        status_denda: 'lunas',
        tanggal_bayar: new Date(),
        metode_pembayaran
      });

      return rental;
    }
  }
};

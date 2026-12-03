
const { Booking, BookingService, BookingHistory, Service, sequelize } = require('../../models');
const { requireAuth, requireRole, err } = require('../../utils/auth');

const statuses = ['menunggu', 'diproses', 'selesai', 'dibatalkan'];

module.exports = {
  Query: {
    bookings: async (_, __, ctx) => {
      requireRole(ctx, 'admin');
      return Booking.findAll({
        include: [
          { model: BookingService, as: 'bookingServices', include: [{ model: Service, as: 'service' }] },
          { model: BookingHistory, as: 'history' }
        ],
        order: [['created_at', 'DESC']]
      });
    },

    booking: async (_, { id }, ctx) => {
      const current = requireAuth(ctx);
      const booking = await Booking.findByPk(id, {
        include: [
          { model: BookingService, as: 'bookingServices', include: [{ model: Service, as: 'service' }] },
          { model: BookingHistory, as: 'history' }
        ]
      });

      if (!booking) return null;
      if (current.role !== 'admin' && booking.id_user !== current.id_user) {
        throw err('Tidak memiliki akses.', 'FORBIDDEN');
      }
      return booking;
    },

    myBookings: async (_, __, ctx) => {
      const current = requireAuth(ctx);
      return Booking.findAll({
        where: { id_user: current.id_user },
        include: [
          { model: BookingService, as: 'bookingServices', include: [{ model: Service, as: 'service' }] },
          { model: BookingHistory, as: 'history' }
        ],
        order: [['created_at', 'DESC']]
      });
    }
  },

  Mutation: {
    createBooking: async (_, args, ctx) => {
      const current = requireAuth(ctx);

      if (!args.serviceIds.length) {
        throw err('Pilih minimal satu layanan.', 'BAD_USER_INPUT');
      }

      return sequelize.transaction(async (transaction) => {
        const services = await Service.findAll({
          where: { id_service: args.serviceIds, is_active: true },
          transaction
        });

        if (services.length !== new Set(args.serviceIds.map(String)).size) {
          throw err('Ada layanan yang tidak ditemukan atau tidak aktif.', 'BAD_USER_INPUT');
        }

        const booking = await Booking.create({
          id_user: current.id_user,
          nama_pemesan: args.nama_pemesan,
          no_wa: args.no_wa,
          detail: args.detail || null,
          tanggal_booking: args.tanggal_booking,
          status: 'menunggu'
        }, { transaction });

        await BookingService.bulkCreate(
          args.serviceIds.map(id => ({
            id_booking: booking.id_booking,
            id_service: id
          })),
          { transaction }
        );

        await BookingHistory.create({
          id_booking: booking.id_booking,
          status: 'menunggu',
          keterangan: 'Booking dibuat oleh pelanggan',
          changed_by: null
        }, { transaction });

        return booking;
      });
    },

    updateBookingStatus: async (_, { id, status, catatan_admin }, ctx) => {
      const admin = requireRole(ctx, 'admin');

      if (!statuses.includes(status)) {
        throw err('Status booking tidak valid.', 'BAD_USER_INPUT');
      }

      return sequelize.transaction(async (transaction) => {
        const booking = await Booking.findByPk(id, { transaction });
        if (!booking) throw err('Booking tidak ditemukan.', 'NOT_FOUND');

        await booking.update({
          status,
          catatan_admin: catatan_admin ?? booking.catatan_admin
        }, { transaction });

        await BookingHistory.create({
          id_booking: id,
          status,
          keterangan: catatan_admin || `Status diubah menjadi ${status}`,
          changed_by: admin.id_user
        }, { transaction });

        return booking;
      });
    },

    cancelBooking: async (_, { id }, ctx) => {
      const current = requireAuth(ctx);

      return sequelize.transaction(async (transaction) => {
        const booking = await Booking.findByPk(id, { transaction });
        if (!booking) throw err('Booking tidak ditemukan.', 'NOT_FOUND');

        if (current.role !== 'admin' && booking.id_user !== current.id_user) {
          throw err('Tidak memiliki akses.', 'FORBIDDEN');
        }

        if (booking.status === 'selesai') {
          throw err('Booking yang selesai tidak bisa dibatalkan.', 'BAD_USER_INPUT');
        }

        await booking.update({ status: 'dibatalkan' }, { transaction });

        await BookingHistory.create({
          id_booking: id,
          status: 'dibatalkan',
          keterangan: 'Booking dibatalkan',
          changed_by: current.id_user
        }, { transaction });

        return true;
      });
    }
  }
};

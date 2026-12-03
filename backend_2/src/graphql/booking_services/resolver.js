
const { Booking, BookingService, Service } = require('../../models');
const { requireAuth, requireRole, err } = require('../../utils/auth');

module.exports = {
  Query: {
    bookingServices: async (_, { id_booking }, ctx) => {
      const current = requireAuth(ctx);
      const booking = await Booking.findByPk(id_booking);

      if (!booking) throw err('Booking tidak ditemukan.', 'NOT_FOUND');

      if (current.role !== 'admin' && booking.id_user !== current.id_user) {
        throw err('Tidak memiliki akses.', 'FORBIDDEN');
      }

      return BookingService.findAll({
        where: { id_booking },
        include: [{ model: Service, as: 'service' }]
      });
    }
  },

  Mutation: {
    addBookingService: async (_, { id_booking, id_service }, ctx) => {
      requireRole(ctx, 'admin');

      const booking = await Booking.findByPk(id_booking);
      if (!booking) throw err('Booking tidak ditemukan.', 'NOT_FOUND');

      const service = await Service.findOne({
        where: { id_service, is_active: true }
      });
      if (!service) throw err('Layanan tidak ditemukan.', 'NOT_FOUND');

      const existing = await BookingService.findOne({
        where: { id_booking, id_service }
      });
      if (existing) throw err('Layanan sudah ada di booking.', 'BAD_USER_INPUT');

      return BookingService.create({ id_booking, id_service });
    },

    removeBookingService: async (_, { id_booking_service }, ctx) => {
      requireRole(ctx, 'admin');

      const item = await BookingService.findByPk(id_booking_service);
      if (!item) throw err('Data layanan booking tidak ditemukan.', 'NOT_FOUND');

      await item.destroy();
      return true;
    }
  }
};


const { Booking, BookingHistory, User } = require('../../models');
const { requireAuth, err } = require('../../utils/auth');

module.exports = {
  Query: {
    bookingHistory: async (_, { id_booking }, ctx) => {
      const current = requireAuth(ctx);
      const booking = await Booking.findByPk(id_booking);

      if (!booking) throw err('Booking tidak ditemukan.', 'NOT_FOUND');

      if (current.role !== 'admin' && booking.id_user !== current.id_user) {
        throw err('Tidak memiliki akses.', 'FORBIDDEN');
      }

      return BookingHistory.findAll({
        where: { id_booking },
        include: [{ model: User, as: 'changedBy', attributes: ['id_user', 'nama', 'role'] }],
        order: [['created_at', 'ASC']]
      });
    }
  }
};

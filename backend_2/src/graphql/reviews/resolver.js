
const { Review, Booking, User } = require('../../models');
const { requireAuth, requireRole, err } = require('../../utils/auth');

module.exports = {
  Query: {
    reviews: () => Review.findAll({
      include: [{ model: User, as: 'user', attributes: ['id_user', 'nama', 'foto'] }],
      order: [['created_at', 'DESC']]
    }),

    review: (_, { id }) => Review.findByPk(id, {
      include: [{ model: User, as: 'user', attributes: ['id_user', 'nama', 'foto'] }]
    }),

    myReviews: (_, __, ctx) => {
      const current = requireAuth(ctx);
      return Review.findAll({
        where: { id_user: current.id_user },
        order: [['created_at', 'DESC']]
      });
    }
  },

  Mutation: {
    createReview: async (_, args, ctx) => {
      const current = requireAuth(ctx);

      if (!Number.isInteger(args.rating) || args.rating < 1 || args.rating > 5) {
        throw err('Rating harus antara 1 sampai 5.', 'BAD_USER_INPUT');
      }

      if (args.id_booking) {
        const booking = await Booking.findByPk(args.id_booking);
        if (!booking) throw err('Booking tidak ditemukan.', 'NOT_FOUND');

        if (booking.id_user !== current.id_user) {
          throw err('Booking bukan milik Anda.', 'FORBIDDEN');
        }

        if (booking.status !== 'selesai') {
          throw err('Review hanya dapat diberikan untuk booking yang selesai.', 'BAD_USER_INPUT');
        }

        const existing = await Review.findOne({
          where: { id_booking: args.id_booking }
        });
        if (existing) throw err('Booking ini sudah memiliki review.', 'BAD_USER_INPUT');
      }

      return Review.create({
        id_user: current.id_user,
        id_booking: args.id_booking || null,
        rating: args.rating,
        komentar: args.komentar || null
      });
    },

    updateReview: async (_, { id, ...args }, ctx) => {
      const current = requireAuth(ctx);
      const review = await Review.findByPk(id);

      if (!review) throw err('Review tidak ditemukan.', 'NOT_FOUND');

      if (current.role !== 'admin' && review.id_user !== current.id_user) {
        throw err('Tidak memiliki akses.', 'FORBIDDEN');
      }

      if (args.rating !== undefined &&
          (!Number.isInteger(args.rating) || args.rating < 1 || args.rating > 5)) {
        throw err('Rating harus antara 1 sampai 5.', 'BAD_USER_INPUT');
      }

      await review.update(args);
      return review;
    },

    deleteReview: async (_, { id }, ctx) => {
      const current = requireAuth(ctx);
      const review = await Review.findByPk(id);

      if (!review) throw err('Review tidak ditemukan.', 'NOT_FOUND');

      if (current.role !== 'admin' && review.id_user !== current.id_user) {
        throw err('Tidak memiliki akses.', 'FORBIDDEN');
      }

      await review.destroy();
      return true;
    }
  }
};

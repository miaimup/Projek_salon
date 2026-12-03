
const { mergeResolvers } = require('@graphql-tools/merge');

// ============================
// SCHEMA
// ============================

const usersSchema = require('./users/schema');
const servicesSchema = require('./services/schema');
const bookingsSchema = require('./bookings/schema');
const bookingServicesSchema = require('./booking_services/schema');
const bookingHistorySchema = require('./booking_history/schema');
const rentalsSchema = require('./rentals/schema');
const rentalFineSettingsSchema = require('./rental_fine_settings/schema');
const reviewsSchema = require('./reviews/schema');
const siteSettingsSchema = require('./site_settings/schema');
const passwordResetsSchema = require('./password_resets/schema');

// ============================
// RESOLVER
// ============================

const usersResolver = require('./users/resolver');
const servicesResolver = require('./services/resolver');
const bookingsResolver = require('./bookings/resolver');
const bookingServicesResolver = require('./booking_services/resolver');
const bookingHistoryResolver = require('./booking_history/resolver');
const rentalsResolver = require('./rentals/resolver');
const rentalFineSettingsResolver = require('./rental_fine_settings/resolver');
const reviewsResolver = require('./reviews/resolver');
const siteSettingsResolver = require('./site_settings/resolver');
const passwordResetsResolver = require('./password_resets/resolver');

// ============================
// TYPE DEFINITIONS
// ============================

const typeDefs = `
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }

  ${usersSchema}
  ${servicesSchema}
  ${bookingsSchema}
  ${bookingServicesSchema}
  ${bookingHistorySchema}
  ${rentalsSchema}
  ${rentalFineSettingsSchema}
  ${reviewsSchema}
  ${siteSettingsSchema}
  ${passwordResetsSchema}
`;

// ============================
// MERGE ALL RESOLVERS
// ============================

const resolvers = mergeResolvers([
  usersResolver,
  servicesResolver,
  bookingsResolver,
  bookingServicesResolver,
  bookingHistoryResolver,
  rentalsResolver,
  rentalFineSettingsResolver,
  reviewsResolver,
  siteSettingsResolver,
  passwordResetsResolver,

  // RELATION RESOLVERS
  {
    Booking: {
      user: (parent) =>
        parent.user || parent.getUser(),

      bookingServices: (parent) =>
        parent.bookingServices || parent.getBookingServices({
          include: [{ association: 'service' }]
        }),

      history: (parent) =>
        parent.history || parent.getHistory(),

      rental: (parent) =>
        parent.rental || parent.getRental()
    },

    BookingService: {
      booking: (parent) =>
        parent.booking || parent.getBooking(),

      service: (parent) =>
        parent.service || parent.getService()
    },

    BookingHistory: {
      booking: (parent) =>
        parent.booking || parent.getBooking(),

      changedBy: (parent) =>
        parent.changedBy || parent.getChangedBy()
    },

    Rental: {
      booking: (parent) =>
        parent.booking || parent.getBooking()
    },

    Review: {
      user: (parent) =>
        parent.user || parent.getUser(),

      booking: (parent) =>
        parent.booking || parent.getBooking()
    }
  }
]);

module.exports = {
  typeDefs,
  resolvers
};

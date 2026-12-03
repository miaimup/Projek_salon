
module.exports = `
  type BookingService {
    id_booking_service: ID!
    id_booking: ID!
    id_service: ID!
    booking: Booking
    service: Service
  }

  extend type Query {
    bookingServices(id_booking: ID!): [BookingService!]!
  }

  extend type Mutation {
    addBookingService(id_booking: ID!, id_service: ID!): BookingService!
    removeBookingService(id_booking_service: ID!): Boolean!
  }
`;

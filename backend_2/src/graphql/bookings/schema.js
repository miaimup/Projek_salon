
module.exports = `
  type Booking {
    id_booking: ID!
    id_user: ID!
    nama_pemesan: String!
    no_wa: String!
    detail: String
    tanggal_booking: String!
    status: String!
    catatan_admin: String
    created_at: String
    updated_at: String
    user: User
    bookingServices: [BookingService!]!
    history: [BookingHistory!]!
    rental: Rental
  }

  extend type Query {
    bookings: [Booking!]!
    booking(id: ID!): Booking
    myBookings: [Booking!]!
  }

  extend type Mutation {
    createBooking(
      nama_pemesan: String!
      no_wa: String!
      detail: String
      tanggal_booking: String!
      serviceIds: [ID!]!
    ): Booking!

    updateBookingStatus(id: ID!, status: String!, catatan_admin: String): Booking!
    cancelBooking(id: ID!): Boolean!
  }
`;

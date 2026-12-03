
module.exports = `
  type BookingHistory {
    id_history: ID!
    id_booking: ID!
    status: String!
    keterangan: String
    changed_by: ID
    created_at: String

    booking: Booking
    changedBy: User
  }

  extend type Query {
    bookingHistory(id_booking: ID!): [BookingHistory!]!
  }
`;

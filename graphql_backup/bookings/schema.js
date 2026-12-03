module.exports = `#graphql
  enum StatusBooking {
    pending
    dikonfirmasi
    selesai
    dibatalkan
  }
  type Booking {
    id_booking: ID!
    id_user: ID!
    id_category: ID!
    id_service: ID
    id_outfit: ID
    id_size: ID
    tanggal_booking: String!
    status: StatusBooking!
    created_at: String
    user: User
    category: Category
    service: Service
    outfit: Outfit
    size: OutfitSize
  }
  input BookingInput {
    "Diabaikan untuk PELANGGAN (otomatis akun sendiri). Wajib untuk ADMIN."
    id_user: ID
    id_category: ID!
    id_service: ID
    id_outfit: ID
    id_size: ID
    "Format YYYY-MM-DD"
    tanggal_booking: String!
    status: StatusBooking
  }
  input BookingUpdateInput {
    id_category: ID
    id_service: ID
    id_outfit: ID
    id_size: ID
    tanggal_booking: String
    status: StatusBooking
  }
  extend type Query {
    bookings(status: StatusBooking): [Booking!]!
    bookingById(id: ID!): Booking
  }
  extend type Mutation {
    tambahBooking(input: BookingInput!): Booking!
    updateBooking(id: ID!, input: BookingUpdateInput!): Booking!
    deleteBooking(id: ID!): Boolean!
  }
`;

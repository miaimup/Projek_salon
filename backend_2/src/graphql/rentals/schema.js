
module.exports = `
  type Rental {
    id_rental: ID!
    id_booking: ID!
    harga_sewa: Float!
    tanggal_mulai: String!
    tanggal_jatuh_tempo: String!
    tanggal_kembali: String
    kondisi: String!
    hari_terlambat: Int!
    denda_keterlambatan: Float!
    denda_kondisi: Float!
    denda_total: Float!
    status_denda: String!
    tanggal_bayar: String
    metode_pembayaran: String
    catatan: String
    id_admin: ID
    booking: Booking
  }

  extend type Query {
    rentals: [Rental!]!
    rental(id: ID!): Rental
    myRental: [Rental!]!
  }

  extend type Mutation {
    createRental(
      id_booking: ID!
      harga_sewa: Float!
      tanggal_mulai: String!
      tanggal_jatuh_tempo: String!
    ): Rental!

    returnRental(
      id_rental: ID!
      tanggal_kembali: String!
      kondisi: String!
      catatan: String
    ): Rental!

    payRentalFine(id_rental: ID!, metode_pembayaran: String!): Rental!
  }
`;

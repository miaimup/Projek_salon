
module.exports = `
  type RentalFineSetting {
    id_settings: ID!
    denda_terlambat_per_hari: Float!
    denda_rusak_percent: Float!
    denda_hilang_percent: Float!
    updated_at: String
  }

  extend type Query {
    rentalFineSettings: RentalFineSetting
  }

  extend type Mutation {
    updateRentalFineSettings(
      denda_terlambat_per_hari: Float!
      denda_rusak_percent: Float!
      denda_hilang_percent: Float!
    ): RentalFineSetting!
  }
`;


module.exports = `
  type Service {
    id_service: ID!
    nama_service: String!
    deskripsi: String
    gambar: String
    is_exclusive: Boolean!
    is_active: Boolean!
  }

  extend type Query {
    services: [Service!]!
    service(id: ID!): Service
  }

  extend type Mutation {
    createService(
      nama_service: String!
      deskripsi: String
      gambar: String
      is_exclusive: Boolean
    ): Service!

    updateService(
      id: ID!
      nama_service: String
      deskripsi: String
      gambar: String
      is_exclusive: Boolean
      is_active: Boolean
    ): Service!

    deleteService(id: ID!): Boolean!
  }
`;

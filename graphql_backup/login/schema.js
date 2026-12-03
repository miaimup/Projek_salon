module.exports = `#graphql
  type Login {
    id_login: ID!
    id_user: ID!
    username: String!
    role: String!
    is_active: Boolean!
    created_at: String
    updated_at: String
    user: User
  }
  type AuthPayload {
    token: String!
    login: Login!
  }
  input BuatAkunInput {
    nama: String!
    no_wa: String!
    alamat_tempat_tinggal: String
    username: String!
    password: String!
    "Hanya berlaku jika dibuat oleh ADMIN. Selain itu otomatis PELANGGAN."
    role: String
  }
  extend type Query {
    me: Login
  }
  extend type Mutation {
    login(username: String!, password: String!): AuthPayload!
    logout: Boolean!
    buatAkun(input: BuatAkunInput!): Login!
  }
`;


module.exports = `
  type User {
    id_user: ID!
    nama: String!
    email: String!
    no_wa: String
    role: String!
    foto: String
    is_active: Boolean!
    created_at: String
    updated_at: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  extend type Query {
    users: [User!]!
    me: User
    user(id: ID!): User
  }

  extend type Mutation {
    requestRegistrationOtp(
      nama: String!
      email: String!
      no_wa: String
      password: String!
    ): Boolean!

    verifyRegistrationOtp(
      email: String!
      otp: String!
    ): AuthPayload!

    login(
      email: String!
      password: String!
    ): AuthPayload!

    updateUser(
      nama: String
      no_wa: String
      foto: String
    ): User!

    deactivateUser(id: ID!): Boolean!
  }
`;


module.exports = `
  type PasswordReset {
    id_reset: ID!
    id_user: ID!
    expired_at: String!
    used_at: String
    created_at: String
  }

  extend type Mutation {
    createPasswordReset(email: String!): String!
    resetPassword(token: String!, newPassword: String!): Boolean!
  }
`;

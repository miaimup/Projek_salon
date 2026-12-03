
module.exports = `
  type Review {
    id_review: ID!
    id_user: ID!
    id_booking: ID
    rating: Int!
    komentar: String
    created_at: String
    user: User
    booking: Booking
  }

  extend type Query {
    reviews: [Review!]!
    review(id: ID!): Review
    myReviews: [Review!]!
  }

  extend type Mutation {
    createReview(id_booking: ID, rating: Int!, komentar: String): Review!
    updateReview(id: ID!, rating: Int, komentar: String): Review!
    deleteReview(id: ID!): Boolean!
  }
`;

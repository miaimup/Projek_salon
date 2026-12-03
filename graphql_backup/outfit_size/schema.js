module.exports = `#graphql
  type OutfitSize {
    id_size: ID!
    id_outfit: ID!
    ukuran: String!
    stok: Int!
    outfit: Outfit
  }
  input OutfitSizeInput {
    id_outfit: ID!
    ukuran: String!
    stok: Int
  }
  input OutfitSizeUpdateInput {
    id_outfit: ID
    ukuran: String
    stok: Int
  }
  extend type Query {
    outfitSizes(id_outfit: ID): [OutfitSize!]!
    outfitSizeById(id: ID!): OutfitSize
  }
  extend type Mutation {
    tambahOutfitSize(input: OutfitSizeInput!): OutfitSize!
    updateOutfitSize(id: ID!, input: OutfitSizeUpdateInput!): OutfitSize!
    deleteOutfitSize(id: ID!): Boolean!
  }
`;

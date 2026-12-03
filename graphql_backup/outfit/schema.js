module.exports = `#graphql
  type Outfit {
    id_outfit: ID!
    id_category: ID!
    nama_outfit: String!
    deskripsi: String
    harga_sewa: Float!
    gambar: String
    is_featured: Boolean!
    category: Category
    sizes: [OutfitSize!]!
  }
  input OutfitInput {
    id_category: ID!
    nama_outfit: String!
    deskripsi: String
    harga_sewa: Float
    gambar: String
    is_featured: Boolean
  }
  input OutfitUpdateInput {
    id_category: ID
    nama_outfit: String
    deskripsi: String
    harga_sewa: Float
    gambar: String
    is_featured: Boolean
  }
  extend type Query {
    "Filter opsional: hanya outfit featured"
    outfits(featured: Boolean): [Outfit!]!
    outfitById(id: ID!): Outfit
  }
  extend type Mutation {
    tambahOutfit(input: OutfitInput!): Outfit!
    updateOutfit(id: ID!, input: OutfitUpdateInput!): Outfit!
    deleteOutfit(id: ID!): Boolean!
  }
`;

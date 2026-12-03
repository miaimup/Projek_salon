
module.exports = `
  type SiteSetting {
    setting_key: String!
    setting_value: String!
  }

  extend type Query {
    siteSettings: [SiteSetting!]!
    siteSetting(key: String!): SiteSetting
  }

  extend type Mutation {
    updateSiteSetting(key: String!, value: String!): SiteSetting!
  }
`;

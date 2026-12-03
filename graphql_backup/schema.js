const user = require('./user/schema');
const userR = require('./user/resolvers');
const login = require('./login/schema');
const loginR = require('./login/resolvers');
const category = require('./category/schema');
const categoryR = require('./category/resolvers');
const service = require('./service/schema');
const serviceR = require('./service/resolvers');
const outfit = require('./outfit/schema');
const outfitR = require('./outfit/resolvers');
const outfitSize = require('./outfit_size/schema');
const outfitSizeR = require('./outfit_size/resolvers');
const booking = require('./bookings/schema');
const bookingR = require('./bookings/resolvers');

const base = `#graphql
  type Query { _empty: String }
  type Mutation { _empty: String }
`;

const typeDefs = [base, user, login, category, service, outfit, outfitSize, booking];

// merge sederhana: gabungkan Query & Mutation, tipe lain apa adanya
function mergeResolvers(...list) {
  const out = {};
  for (const r of list) for (const key of Object.keys(r)) out[key] = { ...(out[key] || {}), ...r[key] };
  return out;
}

const resolvers = mergeResolvers(userR, loginR, categoryR, serviceR, outfitR, outfitSizeR, bookingR);

module.exports = { typeDefs, resolvers };

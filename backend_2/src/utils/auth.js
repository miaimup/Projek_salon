
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { GraphQLError } = require('graphql');
const { User } = require('../models');

const revokedTokens = new Set();

const err = (message, code) =>
  new GraphQLError(message, {
    extensions: { code }
  });

function signToken(user) {
  return jwt.sign(
    {
      sub: user.id_user,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
      jwtid: crypto.randomUUID()
    }
  );
}

async function buildContext({ req }) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ')
    ? header.slice(7)
    : null;

  if (!token || revokedTokens.has(token)) {
    return { login: null, token: null };
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const login = await User.findByPk(payload.sub);

    if (!login || !login.is_active) {
      return { login: null, token: null };
    }

    return { login, token };
  } catch {
    return { login: null, token: null };
  }
}

const revokeToken = (token) => {
  if (token) revokedTokens.add(token);
};

function requireAuth(ctx) {
  if (!ctx.login) {
    throw err('Anda harus login terlebih dahulu.', 'UNAUTHENTICATED');
  }

  return ctx.login;
}

function requireRole(ctx, ...roles) {
  const login = requireAuth(ctx);

  if (!roles.includes(login.role)) {
    throw err('Anda tidak memiliki hak akses.', 'FORBIDDEN');
  }

  return login;
}

const isAdmin = (ctx) =>
  !!ctx.login && ctx.login.role === 'admin';

const iso = (d) =>
  d ? new Date(d).toISOString() : null;

module.exports = {
  err,
  signToken,
  buildContext,
  revokeToken,
  requireAuth,
  requireRole,
  isAdmin,
  iso
};

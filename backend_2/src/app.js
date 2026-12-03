
const express = require('express');
const cors = require('cors');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');

const { typeDefs, resolvers } = require('./graphql/schema');
const { buildContext } = require('./utils/auth');

async function createApp() {
    const app = express();

    const server = new ApolloServer({
        typeDefs,
        resolvers
    });

    await server.start();

    app.use(
        '/graphql',
        cors({
            origin: true
        }),
        express.json(),
        expressMiddleware(server, {
            context: buildContext
        })
    );

    return app;
}

module.exports = { createApp };


import express from 'express';
import { ApolloServer } from 'apollo-server-express'
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers.js';
import { connectDB } from './db.js';

async function startServer() {
  const app = express();
  
  // Connect to MongoDB
  await connectDB();
  
  console.log('Connected to MongoDB');
  
  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      return {
        // Add any context data here
      };
    },
  });
  
  await server.start();
  server.applyMiddleware({ app });
  
  const PORT = process.env.PORT || 4000;
  
  app.listen(PORT, () => {
    console.log(`🚀 GraphQL server running at http://localhost:${PORT}${server.graphqlPath}`);
  });
}

startServer().catch(error => {
  console.error('Error starting server:', error);
});
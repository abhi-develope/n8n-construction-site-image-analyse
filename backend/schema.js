// graphql-backend/schema.js
import { gql } from 'apollo-server-express';

const typeDefs = gql`
  type Analysis {
    id: ID!
    name: String!
    email: String!
    phone: String!
    imageUrl: String
    aiDescription: String!
    createdAt: String!
  }

  input AnalysisInput {
    name: String!
    email: String!
    phone: String!
    imageUrl: String
    aiDescription: String!
  }

  type Mutation {
    createAnalysis(input: AnalysisInput!): Analysis!
    deleteAnalysis(id: ID!): Boolean!
  }

  type Query {
    getAnalyses: [Analysis!]!
    getAnalysis(id: ID!): Analysis
    searchAnalyses(query: String!): [Analysis!]!
  }
`;

export { typeDefs };
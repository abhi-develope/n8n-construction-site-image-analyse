// graphql-backend/resolvers.js
import Analysis from './models/analyse.js';

const resolvers = {
  Query: {
    getAnalyses: async () => {
      try {
        const analyses = await Analysis.find().sort({ createdAt: -1 });
        return analyses;
      } catch (error) {
        throw new Error(`Failed to fetch analyses: ${error.message}`);
      }
    },

    getAnalysis: async (_, { id }) => {
      try {
        const analysis = await Analysis.findById(id);
        if (!analysis) {
          throw new Error('Analysis not found');
        }
        return analysis;
      } catch (error) {
        throw new Error(`Failed to fetch analysis: ${error.message}`);
      }
    },

    searchAnalyses: async (_, { query }) => {
      try {
        const analyses = await Analysis.find({
          $or: [
            { email: { $regex: query, $options: 'i' } },
            { aiDescription: { $regex: query, $options: 'i' } }
          ]
        }).sort({ createdAt: -1 });
        return analyses;
      } catch (error) {
        throw new Error(`Failed to search analyses: ${error.message}`);
      }
    }
  },

  Mutation: {
    createAnalysis: async (_, { input }) => {
      try {
        // Only accept expected fields
        const { email, imageUrl, aiDescription } = input;
        const analysis = new Analysis({ email, imageUrl, aiDescription });
        await analysis.save();
        return analysis;
      } catch (error) {
        throw new Error(`Failed to create analysis: ${error.message}`);
      }
    },

    deleteAnalysis: async (_, { id }) => {
      try {
        const result = await Analysis.findByIdAndDelete(id);
        return !!result;
      } catch (error) {
        throw new Error(`Failed to delete analysis: ${error.message}`);
      }
    }
  }
};

export { resolvers };
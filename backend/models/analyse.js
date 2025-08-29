// graphql-backend/models/Analysis.js
import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  imageUrl: {
    type: String,
    trim: true
  },
  aiDescription: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

const Analysis = mongoose.model('Analysis', analysisSchema);
export default Analysis;
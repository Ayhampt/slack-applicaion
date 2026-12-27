import mongoose from 'mongoose';

import { MONGODB_URI_DEV, MONGODB_URI_PROD, NODE_ENV } from './serverConfig.js';

export default async function connectDB() {
  try {
    let mongoURI;

    if (NODE_ENV === 'development') {
      mongoURI = MONGODB_URI_DEV;
    } else if (NODE_ENV === 'production') {
      mongoURI = MONGODB_URI_PROD;
    } else {
      throw new Error(`Invalid NODE_ENV: ${NODE_ENV}`);
    }

    if (!mongoURI) {
      throw new Error('MongoDB connection URI is missing');
    }

    await mongoose.connect(mongoURI);

    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    throw error;
  }
}

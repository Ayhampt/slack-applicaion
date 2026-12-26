import mongoose from 'mongoose';
import { NODE_ENV, MONGODB_URI_DEV, MONGODB_URI_PROD } from './serverConfig';

export default async function connectDB() {
  try {
    if (NODE_ENV === 'development') {
      await mongoose.connect(MONGODB_URI_DEV);
    } else if (NODE_ENV === 'production') {
      await mongoose.connect(MONGODB_URI_PROD);
    }
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

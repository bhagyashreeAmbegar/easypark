import mongoose from 'mongoose';
import { Booking, User } from '../models/index.js';
export async function connectDB(uri) {
  await mongoose.connect(uri);
  await Promise.all([Booking.init(), User.init()]); // unique indexes must exist first
}

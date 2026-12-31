import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../src/config/db.js';
import { User, Lot, Slot } from '../src/models/index.js';
await connectDB(process.env.MONGO_URI);
const { ADMIN_EMAIL: email, ADMIN_PASSWORD: pw } = process.env;
if (email && pw && !(await User.exists({ email: email.toLowerCase() })))
  await User.create({ name: 'Admin', email, role: 'admin', passwordHash: await bcrypt.hash(pw, 10) });
if (!(await Lot.exists())) {
  for (const [name, address, pricePerHour] of [['Central Mall', 'Main Road', 40], ['Station Parking', 'Station Road', 30]]) {
    const lot = await Lot.create({ name, address, pricePerHour });
    await Slot.insertMany(Array.from({ length: 10 }, (_, i) => ({ lotId: lot._id, label: `P${i + 1}` })));
  }
}
console.log('Seed done');
await mongoose.disconnect();

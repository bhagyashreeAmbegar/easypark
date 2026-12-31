import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const ref = (name) => ({ type: Schema.Types.ObjectId, ref: name, required: true });

export const User = model('User', new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['driver', 'admin'], default: 'driver' },
}));
export const Lot = model('ParkingLot', new Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  pricePerHour: { type: Number, required: true, min: 0 },
  isActive: { type: Boolean, default: true },
}));
export const Slot = model('Slot', new Schema({ lotId: ref('ParkingLot'), label: String }));

const booking = new Schema({
  userId: ref('User'), lotId: ref('ParkingLot'), slotId: ref('Slot'),
  startTime: Date, endTime: Date, timeBlocks: [Date],
  vehicleNumber: String, price: Number,
  status: { type: String, enum: ['active', 'cancelled'], default: 'active' },
});
// MongoDB itself rejects two active bookings for one slot and time block
booking.index({ slotId: 1, timeBlocks: 1 }, { unique: true, partialFilterExpression: { status: 'active' } });
export const Booking = model('Booking', booking);

import { Booking, Slot, Lot } from '../models/index.js';
import { text, id } from '../validators/index.js';
import { timeRange } from '../services/time.js';
import { httpError } from '../utils/httpError.js';

export async function create(req, res) {
  const b = req.body ?? {};
  const slot = await Slot.findById(id(b.slotId));
  const lot = slot && (await Lot.findOne({ _id: slot.lotId, isActive: true }));
  if (!lot) throw httpError(404, 'Slot not found');
  const { hours, ...range } = timeRange(b.startTime, b.endTime);
  const booking = await Booking.create({ ...range, userId: req.user._id, lotId: lot._id, slotId: slot._id,
    vehicleNumber: text(b.vehicleNumber, 'vehicle number', 15).toUpperCase(), price: hours * lot.pricePerHour });
  res.status(201).json(booking);
}
export async function mine(req, res) {
  res.json(await Booking.find({ userId: req.user._id }).populate('lotId', 'name').populate('slotId', 'label').sort('-startTime'));
}
export async function cancel(req, res) {
  const booking = await Booking.findOneAndUpdate(
    { _id: id(req.params.id), userId: req.user._id, status: 'active', startTime: { $gt: new Date() } },
    { status: 'cancelled' }, { new: true });
  if (!booking) throw httpError(404, 'No upcoming booking found to cancel');
  res.json(booking);
}

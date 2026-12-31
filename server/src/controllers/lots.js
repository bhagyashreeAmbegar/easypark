import { Lot, Slot, Booking } from '../models/index.js';
import { text, number, id } from '../validators/index.js';
import { timeRange } from '../services/time.js';
import { httpError } from '../utils/httpError.js';

export async function list(req, res) {
  res.json(await Lot.find(req.user.role === 'admin' ? {} : { isActive: true }).sort('name'));
}
export async function availability(req, res) {
  const lot = await Lot.findOne({ _id: id(req.params.id), isActive: true });
  if (!lot) throw httpError(404, 'Parking lot not found');
  const { timeBlocks } = timeRange(req.query.start, req.query.end);
  const taken = await Booking.find({ lotId: lot._id, status: 'active', timeBlocks: { $in: timeBlocks } }).distinct('slotId');
  const busy = new Set(taken.map(String));
  const slots = await Slot.find({ lotId: lot._id }).sort('_id');
  res.json({ lot, slots: slots.map((s) => ({ id: s._id, label: s.label, free: !busy.has(String(s._id)) })) });
}
export async function create(req, res) {
  const b = req.body ?? {};
  const count = number(b.slotCount, 'Slot count', 1, 100);
  if (!Number.isInteger(count)) throw httpError(400, 'Slot count must be a whole number');
  const lot = await Lot.create({ name: text(b.name, 'name'), address: text(b.address, 'address', 200), pricePerHour: number(b.pricePerHour, 'Price', 0, 10000) });
  await Slot.insertMany(Array.from({ length: count }, (_, i) => ({ lotId: lot._id, label: `P${i + 1}` })));
  res.status(201).json(lot);
}
export async function setActive(req, res) {
  if (typeof req.body?.isActive !== 'boolean') throw httpError(400, 'isActive must be true or false');
  const lot = await Lot.findByIdAndUpdate(id(req.params.id), { isActive: req.body.isActive }, { new: true });
  if (!lot) throw httpError(404, 'Parking lot not found');
  res.json(lot);
}

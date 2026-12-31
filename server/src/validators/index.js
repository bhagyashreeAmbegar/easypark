import mongoose from 'mongoose';
import { httpError } from '../utils/httpError.js';

export function text(value, field, max = 100) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw httpError(400, `Enter a valid ${field}`);
  return value.trim();
}
export function id(value) {
  if (typeof value !== 'string' || !mongoose.isValidObjectId(value)) throw httpError(400, 'Invalid id');
  return value;
}
export function number(value, field, min, max) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max)
    throw httpError(400, `${field} must be from ${min} to ${max}`);
  return value;
}

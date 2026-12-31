import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { httpError } from '../utils/httpError.js';

export async function requireAuth(req, res, next) {
  let payload;
  try { payload = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET); }
  catch { throw httpError(401, 'Please log in'); }
  req.user = await User.findById(payload.id);
  if (!req.user) throw httpError(401, 'Please log in');
  next();
}
export function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') throw httpError(403, 'Admins only');
  next();
}

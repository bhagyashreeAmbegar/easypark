import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { text } from '../validators/index.js';
import { httpError } from '../utils/httpError.js';

const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role });
const session = (u) => ({ user: publicUser(u), token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '1d' }) });

export async function register(req, res) {
  const name = text(req.body?.name, 'name', 60);
  const email = text(req.body?.email, 'email').toLowerCase();
  const password = text(req.body?.password, 'password', 72);
  if (!/^\S+@\S+\.\S+$/.test(email)) throw httpError(400, 'Enter a valid email');
  if (password.length < 8) throw httpError(400, 'Password needs at least 8 characters');
  const user = await User.create({ name, email, passwordHash: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}
export async function login(req, res) {
  const email = text(req.body?.email, 'email').toLowerCase();
  const password = text(req.body?.password, 'password', 72);
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw httpError(401, 'Wrong email or password');
  res.json(session(user));
}
export const me = (req, res) => res.json(publicUser(req.user));

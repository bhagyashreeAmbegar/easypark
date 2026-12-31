import { Router } from 'express';
import * as auth from '../controllers/auth.js';
import * as lots from '../controllers/lots.js';
import * as bookings from '../controllers/bookings.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

export const router = Router();
router.post('/auth/register', auth.register);
router.post('/auth/login', auth.login);
router.use(requireAuth);
router.get('/auth/me', auth.me);
router.get('/lots', lots.list);
router.get('/lots/:id/availability', lots.availability);
router.post('/lots', requireAdmin, lots.create);
router.patch('/lots/:id', requireAdmin, lots.setActive);
router.post('/bookings', bookings.create);
router.get('/bookings/mine', bookings.mine);
router.patch('/bookings/:id/cancel', bookings.cancel);

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import { app } from '../src/app.js';
import { connectDB } from '../src/config/db.js';
import { Lot, Slot } from '../src/models/index.js';

before(async () => {
  const uri = process.env.MONGO_URI_TEST;
  assert.match(uri ?? '', /_test(\?|$)/, 'Test database name must end in _test');
  await mongoose.connect(uri);
  await mongoose.connection.dropDatabase();
  await connectDB(uri);
});
after(() => mongoose.disconnect());

test('booking workflow, clashes and access control', async () => {
  const signUp = async (email) => (await request(app).post('/api/auth/register')
    .send({ name: 'T', email, password: 'password123' }).expect(201)).body.token;
  const a = await signUp('a@test.com'), b = await signUp('b@test.com');
  const lot = await Lot.create({ name: 'L', address: 'A', pricePerHour: 20 });
  const slot = await Slot.create({ lotId: lot._id, label: 'P1' });
  const start = Math.ceil(Date.now() / 3600000) * 3600000 + 3600000;
  const body = { slotId: String(slot._id), vehicleNumber: 'TS09AB1234',
    startTime: new Date(start).toISOString(), endTime: new Date(start + 3600000).toISOString() };
  const book = (token, data = body) => request(app).post('/api/bookings').auth(token, { type: 'bearer' }).send(data);

  await request(app).post('/api/bookings').send(body).expect(401);
  await book(a, { ...body, endTime: body.startTime }).expect(400);
  const first = await book(a).expect(201);
  assert.equal(first.body.price, 20);
  await book(b).expect(409);
  const cancel = (token) => request(app).patch(`/api/bookings/${first.body._id}/cancel`).auth(token, { type: 'bearer' });
  await cancel(b).expect(404);
  await cancel(a).expect(200);
  await book(b).expect(201);
  await request(app).post('/api/lots').auth(a, { type: 'bearer' }).send({}).expect(403);
});

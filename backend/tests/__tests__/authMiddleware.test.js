const jwt = require('jsonwebtoken');
const { connect, close, clear } = require('../setup/db');
const User = require('../../models/User');
const auth = require('../../middleware/auth');

beforeAll(async () => { await connect(); });
afterAll(async () => { await close(); });
afterEach(async () => { await clear(); });

test('auth middleware rejects missing token', async () => {
  const req = { headers: {} };
  const res = { status: jest.fn(() => res), json: jest.fn() };
  const next = jest.fn();
  await auth(req, res, next);
  expect(res.status).toHaveBeenCalledWith(401);
  expect(res.json).toHaveBeenCalledWith({ error: 'No token' });
  expect(next).not.toHaveBeenCalled();
});

test('auth middleware sets req.user for valid token', async () => {
  const u = await User.create({ username: 'x', email: 'x@test.com', passwordHash: 'h' });
  const token = jwt.sign({ id: u._id }, process.env.JWT_SECRET || 'dev_secret');
  const req = { headers: { authorization: 'Bearer ' + token } };
  const res = { status: jest.fn(() => res), json: jest.fn() };
  const next = jest.fn();
  await auth(req, res, next);
  expect(next).toHaveBeenCalled();
  expect(req.user).toBeTruthy();
  expect(req.user.email).toBe('x@test.com');
});

export function errorHandler(err, req, res, next) {
  if (err.code === 11000) return res.status(409).json({ message: 'That is already taken. Choose another.' });
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Server error' : err.message });
}

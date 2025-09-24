module.exports = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ errors });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid blog ID format' });
  }
  console.error('❌ Error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
};

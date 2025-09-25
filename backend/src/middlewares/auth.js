
const jwt = require('jsonwebtoken');
module.exports = function(req, res, next) {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ error: 'Missing token' });
  const token = h.split(' ')[1];
  try { req.user = jwt.verify(token, process.env.JWT_SECRET || 'devsecret'); next(); } catch (e) { res.status(401).json({ error: 'Invalid token' }); }
};

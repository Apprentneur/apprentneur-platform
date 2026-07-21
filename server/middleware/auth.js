const jwt      = require('jsonwebtoken');
const supabase = require('../supabase');

// This middleware runs before protected routes
// It checks the token and attaches the user to the request
module.exports = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { data: user } = await supabase.from('users')
      .select('*').eq('id', decoded.id).single();
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

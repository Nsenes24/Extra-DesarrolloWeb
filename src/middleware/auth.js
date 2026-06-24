const jwt = require('jsonwebtoken');
const { User } = require('../models');

module.exports = async (req, res, next) => {
  const auth = req.headers.authorization;
  if(!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'No token' });
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const user = await User.findByPk(payload.id);
    if(!user) return res.status(401).json({ message: 'Invalid token' });
    req.user = { id: user.id, email: user.email };
    next();
  }catch(err){
    res.status(401).json({ message: 'Invalid token' });
  }
};

const { User } = require('../models');

exports.create = async (req, res) => {
  try{
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    const safe = { id: user.id, name: user.name, email: user.email };
    res.status(201).json(safe);
  }catch(err){
    console.error(err);
    res.status(400).json({ message: 'Error creating user', error: err.message });
  }
};

exports.list = async (req, res) => {
  try{
    const users = await User.findAll({ attributes: ['id','name','email'] });
    res.json(users);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

exports.get = async (req, res) => {
  try{
    const user = await User.findByPk(req.params.id, { attributes: ['id','name','email'] });
    if(!user) return res.status(404).json({ message: 'Not found' });
    res.json(user);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try{
    const user = await User.findByPk(req.params.id);
    if(!user) return res.status(404).json({ message: 'Not found' });
    const { name, email } = req.body;
    await user.update({ name, email });
    res.json({ id: user.id, name: user.name, email: user.email });
  }catch(err){
    res.status(400).json({ message: 'Error updating user', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try{
    const user = await User.findByPk(req.params.id);
    if(!user) return res.status(404).json({ message: 'Not found' });
    await user.destroy();
    res.json({ message: 'Deleted' });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

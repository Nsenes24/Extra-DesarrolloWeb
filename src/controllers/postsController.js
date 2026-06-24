const { Post } = require('../models');

exports.create = async (req, res) => {
  try{
    const { title, content } = req.body;
    const post = await Post.create({ title, content, userId: req.user.id });
    res.status(201).json(post);
  }catch(err){
    res.status(400).json({ message: 'Error creating post', error: err.message });
  }
};

exports.list = async (req, res) => {
  try{
    const posts = await Post.findAll();
    res.json(posts);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

exports.get = async (req, res) => {
  try{
    const post = await Post.findByPk(req.params.id);
    if(!post) return res.status(404).json({ message: 'Not found' });
    res.json(post);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try{
    const post = await Post.findByPk(req.params.id);
    if(!post) return res.status(404).json({ message: 'Not found' });
    if(post.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    const { title, content } = req.body;
    await post.update({ title, content });
    res.json(post);
  }catch(err){
    res.status(400).json({ message: 'Error updating post', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try{
    const post = await Post.findByPk(req.params.id);
    if(!post) return res.status(404).json({ message: 'Not found' });
    if(post.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await post.destroy();
    res.json({ message: 'Deleted' });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

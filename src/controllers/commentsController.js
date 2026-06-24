const { Comment } = require('../models');

exports.create = async (req, res) => {
  try{
    const { content, postId } = req.body;
    const comment = await Comment.create({ content, postId, userId: req.user.id });
    res.status(201).json(comment);
  }catch(err){
    res.status(400).json({ message: 'Error creating comment', error: err.message });
  }
};

exports.list = async (req, res) => {
  try{
    const comments = await Comment.findAll();
    res.json(comments);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

exports.get = async (req, res) => {
  try{
    const comment = await Comment.findByPk(req.params.id);
    if(!comment) return res.status(404).json({ message: 'Not found' });
    res.json(comment);
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try{
    const comment = await Comment.findByPk(req.params.id);
    if(!comment) return res.status(404).json({ message: 'Not found' });
    if(comment.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    const { content } = req.body;
    await comment.update({ content });
    res.json(comment);
  }catch(err){
    res.status(400).json({ message: 'Error updating comment', error: err.message });
  }
};

exports.remove = async (req, res) => {
  try{
    const comment = await Comment.findByPk(req.params.id);
    if(!comment) return res.status(404).json({ message: 'Not found' });
    if(comment.userId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await comment.destroy();
    res.json({ message: 'Deleted' });
  }catch(err){
    res.status(500).json({ message: 'Server error' });
  }
};

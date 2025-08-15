const Post = require('../models/Post');

exports.getAll = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-createdAt', ...filters } = req.query;

    const posts = await Post.find(filters)
      .populate('author')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Post.countDocuments(filters);

    res.json({
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: posts
    });
  } catch (err) {
    next(err);
  }
};

exports.getOne = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('author');
    if (!post) return res.status(404).json({ message: 'Post introuvable' });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const post = await Post.create(req.body);
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
};

exports.updateFull = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ message: 'Post introuvable' });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

exports.updatePartial = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true });
    if (!post) return res.status(404).json({ message: 'Post introuvable' });
    res.json(post);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post introuvable' });
    res.json({ message: 'Post supprimé avec succès' });
  } catch (err) {
    next(err);
  }
};

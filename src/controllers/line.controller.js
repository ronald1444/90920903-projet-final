const { validationResult } = require('express-validator');
const Line = require('../models/Line');

// GET all lines (avec pagination)
exports.getAllLines = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  try {
    const lines = await Line.find()
      .skip((page - 1) * limit)
      .limit(+limit);
    res.json(lines);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET line by id
exports.getLineById = async (req, res) => {
  try {
    const line = await Line.findById(req.params.id);
    if (!line) return res.status(404).json({ message: 'Ligne non trouvée' });
    res.json(line);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create line
exports.createLine = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  try {
    const line = new Line(req.body);
    await line.save();
    res.status(201).json(line);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update line
exports.updateLine = async (req, res) => {
  try {
    const line = await Line.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!line) return res.status(404).json({ message: 'Ligne non trouvée' });
    res.json(line);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PATCH update line (partiel)
exports.patchLine = async (req, res) => {
  try {
    const line = await Line.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!line) return res.status(404).json({ message: 'Ligne non trouvée' });
    res.json(line);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE line
exports.deleteLine = async (req, res) => {
  try {
    const line = await Line.findByIdAndDelete(req.params.id);
    if (!line) return res.status(404).json({ message: 'Ligne non trouvée' });
    res.json({ message: 'Ligne supprimée' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

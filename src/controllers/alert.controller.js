const { validationResult } = require('express-validator');
const Alert = require('../models/Alert');

// GET all alerts (avec pagination)
exports.getAllAlerts = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  try {
    const alerts = await Alert.find()
      .skip((page - 1) * limit)
      .limit(+limit);
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET alert by id
exports.getAlertById = async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);
    if (!alert) return res.status(404).json({ message: 'Alerte non trouvée' });
    res.json(alert);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create alert
exports.createAlert = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  try {
    const alert = new Alert(req.body);
    await alert.save();
    res.status(201).json(alert);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update alert (complet)
exports.updateAlert = async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!alert) return res.status(404).json({ message: 'Alerte non trouvée' });
    res.json(alert);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PATCH update alert (partiel)
exports.patchAlert = async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!alert) return res.status(404).json({ message: 'Alerte non trouvée' });
    res.json(alert);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE alert
exports.deleteAlert = async (req, res) => {
  try {
    const alert = await Alert.findByIdAndDelete(req.params.id);
    if (!alert) return res.status(404).json({ message: 'Alerte non trouvée' });
    res.json({ message: 'Alerte supprimée' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

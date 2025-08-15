const { validationResult } = require('express-validator');
const Incident = require('../models/Incident');

// GET all incidents (avec pagination)
exports.getAllIncidents = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  try {
    const incidents = await Incident.find()
      .skip((page - 1) * limit)
      .limit(+limit);
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET incident by id
exports.getIncidentById = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident non trouvé' });
    res.json(incident);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create incident
exports.createIncident = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  try {
    const incident = new Incident(req.body);
    await incident.save();
    res.status(201).json(incident);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update incident (complet)
exports.updateIncident = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!incident) return res.status(404).json({ message: 'Incident non trouvé' });
    res.json(incident);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PATCH update incident (partiel)
exports.patchIncident = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!incident) return res.status(404).json({ message: 'Incident non trouvé' });
    res.json(incident);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE incident
exports.deleteIncident = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident non trouvé' });
    res.json({ message: 'Incident supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

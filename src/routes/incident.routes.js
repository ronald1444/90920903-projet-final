const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const incidentController = require('../controllers/incident.controller');

// GET all incidents
router.get('/', incidentController.getAllIncidents);

// GET incident by ID
router.get('/:id', incidentController.getIncidentById);

// POST create incident
router.post(
  '/',
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('description').optional().isString(),
  body('status').optional().isIn(['open', 'in_progress', 'closed']),
  incidentController.createIncident
);

// PUT update incident
router.put('/:id', incidentController.updateIncident);

// PATCH update incident (partiel)
router.patch('/:id', incidentController.patchIncident);

// DELETE incident
router.delete('/:id', incidentController.deleteIncident);

module.exports = router;

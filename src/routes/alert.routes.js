const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const alertController = require('../controllers/alert.controller');

// GET all alerts
router.get('/', alertController.getAllAlerts);

// GET alert by ID
router.get('/:id', alertController.getAlertById);

// POST create alert
router.post(
  '/',
  body('title').notEmpty().withMessage('Le titre est requis'),
  body('description').optional().isString(),
  body('priority').optional().isIn(['low', 'medium', 'high']),
  alertController.createAlert
);

// PUT update alert
router.put('/:id', alertController.updateAlert);

// PATCH update alert (partiel)
router.patch('/:id', alertController.patchAlert);

// DELETE alert
router.delete('/:id', alertController.deleteAlert);

module.exports = router;

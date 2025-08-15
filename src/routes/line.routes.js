const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const lineController = require('../controllers/line.controller');

// GET all lines
router.get('/', lineController.getAllLines);

// GET line by ID
router.get('/:id', lineController.getLineById);

// POST create line
router.post(
  '/',
  body('name').notEmpty(),
  body('description').optional().isString(),
  lineController.createLine
);

// PUT update line
router.put('/:id', lineController.updateLine);

// PATCH update line (partiel)
router.patch('/:id', lineController.patchLine);

// DELETE line
router.delete('/:id', lineController.deleteLine);

module.exports = router;

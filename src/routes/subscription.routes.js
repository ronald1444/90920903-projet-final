const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const subscriptionController = require('../controllers/subscription.controller');

// GET all subscriptions
router.get('/', subscriptionController.getAllSubscriptions);

// GET subscription by ID
router.get('/:id', subscriptionController.getSubscriptionById);

// POST create subscription
router.post(
  '/',
  body('user').notEmpty().withMessage('User ID requis'),
  body('lines').isArray().withMessage('Lines doit être un tableau'),
  subscriptionController.createSubscription
);

// PUT update subscription
router.put('/:id', subscriptionController.updateSubscription);

// PATCH update subscription (partiel)
router.patch('/:id', subscriptionController.patchSubscription);

// DELETE subscription
router.delete('/:id', subscriptionController.deleteSubscription);

module.exports = router;

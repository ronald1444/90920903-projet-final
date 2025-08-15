const { validationResult } = require('express-validator');
const Subscription = require('../models/Subscription');

// GET all subscriptions (avec pagination)
exports.getAllSubscriptions = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  try {
    const subscriptions = await Subscription.find()
      .skip((page - 1) * limit)
      .limit(+limit);
    res.json(subscriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET subscription by id
exports.getSubscriptionById = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id).populate('user lines');
    if (!subscription) return res.status(404).json({ message: 'Subscription non trouvée' });
    res.json(subscription);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST create subscription
exports.createSubscription = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });

  try {
    const subscription = new Subscription(req.body);
    await subscription.save();
    res.status(201).json(subscription);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT update subscription (complet)
exports.updateSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!subscription) return res.status(404).json({ message: 'Subscription non trouvée' });
    res.json(subscription);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PATCH update subscription (partiel)
exports.patchSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!subscription) return res.status(404).json({ message: 'Subscription non trouvée' });
    res.json(subscription);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE subscription
exports.deleteSu

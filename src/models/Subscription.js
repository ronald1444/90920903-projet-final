// src/models/Subscription.js
const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  line: { type: mongoose.Schema.Types.ObjectId, ref: 'Line', required: true },
  alertTypes: [{ type: String, enum: ['retard', 'incident', 'travaux', 'autre'], default: [] }],
  active: { type: Boolean, default: true },
  subscribedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Subscription', subscriptionSchema, `${process.env.UUID}_subscriptions`);

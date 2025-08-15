// src/models/Alert.js
const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },    // Utilisateur ciblé
  incident: { type: mongoose.Schema.Types.ObjectId, ref: 'Incident', required: true }, // Incident lié
  message: { type: String, required: true, trim: true },                         // Texte de l’alerte
  read: { type: Boolean, default: false },                                       // Statut lu/non lu
  sentAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema, `${process.env.UUID}_alerts`);

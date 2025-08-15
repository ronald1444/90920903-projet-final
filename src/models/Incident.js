// src/models/Incident.js
const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },          // Ex: "Panne sur la ligne 1"
  description: { type: String, trim: true },
  line: { type: mongoose.Schema.Types.ObjectId, ref: 'Line', required: true },  // Relation avec ligne
  status: {
    type: String,
    enum: ['ouvert', 'en_cours', 'résolu', 'fermé'],
    default: 'ouvert',
  },
  reportedAt: { type: Date, default: Date.now },
  resolvedAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Incident', incidentSchema, `${process.env.UUID}_incidents`);

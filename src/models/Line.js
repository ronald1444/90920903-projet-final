const mongoose = require('mongoose');

const lineSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  society: { type: String, required: true, trim: true },       // ex: "Ligne 1"
  type: { type: String, enum: ['bus', 'metro', 'tram', 'train'], required: true },
  description: { type: String, trim: true },
  stops: [{ type: String }],    // liste des arrêts (simplifié)
  active: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Line', lineSchema, `${process.env.UUID}_lines`);

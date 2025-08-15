const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['voyageur', 'operateur', 'analyste', 'admin'],
    default: 'voyageur',
  },
  subscriptions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' }],
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema, `${process.env.UUID}_users`);
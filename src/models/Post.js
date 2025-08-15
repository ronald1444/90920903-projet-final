const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Le titre est obligatoire'],
    minlength: 3
  },
  content: {
    type: String,
    required: [true, 'Le contenu est obligatoire']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

postSchema.pre('save', function(next) {
  this.title = this.title.trim();
  next();
});

module.exports = mongoose.model('Post', postSchema);

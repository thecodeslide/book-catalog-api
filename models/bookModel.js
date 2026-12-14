const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  author:  { type: String, required: true },
  title:   { type: String, required: true },
  pricing: { type: Number, min: 0 }
});

const Books = mongoose.model('Books', bookSchema);

module.exports = Books;

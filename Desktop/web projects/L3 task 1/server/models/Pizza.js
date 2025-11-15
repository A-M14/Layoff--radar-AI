const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Veg', 'Non-Veg'],
  },
  size: [
    {
      name: {
        type: String,
        required: true,
        enum: ['Small', 'Medium', 'Large'],
      },
      price: {
        type: Number,
        required: true,
      },
    },
  ],
  ingredients: [String],
  isAvailable: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

const Pizza = mongoose.model('Pizza', pizzaSchema);

module.exports = Pizza;

const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const Pizza = require('../models/Pizza');

// @route   GET api/pizzas
// @desc    Get all pizzas
// @access  Public
router.get('/', async (req, res) => {
  try {
    const pizzas = await Pizza.find({ isAvailable: true });
    res.json(pizzas);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/pizzas/:id
// @desc    Get pizza by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) {
      return res.status(404).json({ msg: 'Pizza not found' });
    }
    res.json(pizza);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Pizza not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/pizzas
// @desc    Create a pizza (Admin only)
// @access  Private/Admin
router.post(
  '/',
  [
    auth,
    admin,
    [
      check('name', 'Name is required').not().isEmpty(),
      check('description', 'Description is required').not().isEmpty(),
      check('price', 'Price is required and must be a positive number').isFloat({ min: 0 }),
      check('category', 'Category is required and must be Veg or Non-Veg').isIn(['Veg', 'Non-Veg']),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, description, price, image, category, size, ingredients } = req.body;

      const pizzaFields = {
        name,
        description,
        price,
        image,
        category,
        size: size || [
          { name: 'Small', price: price * 0.8 },
          { name: 'Medium', price: price },
          { name: 'Large', price: price * 1.2 },
        ],
        ingredients: ingredients || [],
      };

      const pizza = new Pizza(pizzaFields);
      await pizza.save();
      res.json(pizza);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   PUT api/pizzas/:id
// @desc    Update a pizza (Admin only)
// @access  Private/Admin
router.put('/:id', [auth, admin], async (req, res) => {
  try {
    const { name, description, price, image, category, size, ingredients, isAvailable } = req.body;

    const pizzaFields = {};
    if (name) pizzaFields.name = name;
    if (description) pizzaFields.description = description;
    if (price) pizzaFields.price = price;
    if (image) pizzaFields.image = image;
    if (category) pizzaFields.category = category;
    if (size) pizzaFields.size = size;
    if (ingredients) pizzaFields.ingredients = ingredients;
    if (typeof isAvailable !== 'undefined') pizzaFields.isAvailable = isAvailable;

    let pizza = await Pizza.findById(req.params.id);

    if (!pizza) {
      return res.status(404).json({ msg: 'Pizza not found' });
    }

    pizza = await Pizza.findByIdAndUpdate(
      req.params.id,
      { $set: pizzaFields },
      { new: true }
    );

    res.json(pizza);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/pizzas/:id
// @desc    Delete a pizza (Admin only)
// @access  Private/Admin
router.delete('/:id', [auth, admin], async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);

    if (!pizza) {
      return res.status(404).json({ msg: 'Pizza not found' });
    }

    await pizza.remove();
    res.json({ msg: 'Pizza removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Pizza not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;

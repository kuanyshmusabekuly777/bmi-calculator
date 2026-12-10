const express = require('express');
const { validateInput, calculateBmi, getCategory } = require('../lib/bmi');
const renderPage = require('../views/page');

const router = express.Router();

// GET / — show the empty form
router.get('/', (req, res) => {
  res.send(renderPage());
});

// POST /calculate-bmi — validate input, calculate BMI, show the result
router.post('/calculate-bmi', (req, res) => {
  // In Express 5 req.body is undefined if there was no body to parse,
  // so fall back to an empty object.
  const { weight, height } = req.body ?? {};
  const values = { weight, height };

  const { errors, weightKg, heightCm } = validateInput(weight, height);

  if (errors.length > 0) {
    // 400 Bad Request: the client sent invalid data
    return res.status(400).send(renderPage({ values, errors }));
  }

  const bmi = calculateBmi(weightKg, heightCm / 100); // cm -> m
  const category = getCategory(bmi);

  res.send(renderPage({ values, result: { bmi, category } }));
});

module.exports = router;

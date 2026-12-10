const express = require('express');
const { validateInput, calculateBmi, getCategory } = require('../lib/bmi');
const renderPage = require('../views/page');

const router = express.Router();

router.get('/', (req, res) => {
  res.send(renderPage());
});

router.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body ?? {};
  const values = { weight, height };

  const { errors, weightKg, heightCm } = validateInput(weight, height);

  if (errors.length > 0) {
    return res.status(400).send(renderPage({ values, errors }));
  }

  const bmi = calculateBmi(weightKg, heightCm / 100);
  const category = getCategory(bmi);

  res.send(renderPage({ values, result: { bmi, category } }));
});

module.exports = router;

function parsePositiveNumber(rawValue, label) {
  if (rawValue === undefined || String(rawValue).trim() === '') {
    return { error: `${label} is required.` };
  }

  const value = Number(rawValue);

  if (!Number.isFinite(value)) {
    return { error: `${label} must be a number.` };
  }

  if (value <= 0) {
    return { error: `${label} must be greater than 0.` };
  }

  return { value };
}

function validateInput(weight, height) {
  const errors = [];

  const w = parsePositiveNumber(weight, 'Weight');
  const h = parsePositiveNumber(height, 'Height');

  if (w.error) errors.push(w.error);
  if (h.error) errors.push(h.error);

  return { errors, weightKg: w.value, heightCm: h.value };
}

function calculateBmi(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

function getCategory(bmi) {
  if (bmi < 18.5) return { key: 'underweight', label: 'Underweight' };
  if (bmi < 25) return { key: 'normal', label: 'Normal weight' };
  if (bmi < 30) return { key: 'overweight', label: 'Overweight' };
  return { key: 'obese', label: 'Obese' };
}

module.exports = { validateInput, calculateBmi, getCategory };

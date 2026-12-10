// Pure functions for BMI: no Express here, so they are easy to test and reuse.

/**
 * Converts a form value to a number and checks it.
 * Returns the number, or an error message.
 */
function parsePositiveNumber(rawValue, label) {
  if (rawValue === undefined || String(rawValue).trim() === '') {
    return { error: `${label} is required.` };
  }

  const value = Number(rawValue);

  // Number.isFinite rejects NaN ("abc") and Infinity ("1e999")
  if (!Number.isFinite(value)) {
    return { error: `${label} must be a number.` };
  }

  if (value <= 0) {
    return { error: `${label} must be greater than 0.` };
  }

  return { value };
}

/**
 * Server-side validation of the form fields.
 * weight: kilograms, height: centimetres.
 */
function validateInput(weight, height) {
  const errors = [];

  const w = parsePositiveNumber(weight, 'Weight');
  const h = parsePositiveNumber(height, 'Height');

  if (w.error) errors.push(w.error);
  if (h.error) errors.push(h.error);

  return { errors, weightKg: w.value, heightCm: h.value };
}

/**
 * BMI = weight (kg) / height² (m)
 */
function calculateBmi(weightKg, heightM) {
  return weightKg / (heightM * heightM);
}

/**
 * Category by BMI value.
 * The assignment lists "18.5–24.9" and "25–29.9"; we use < 25 and < 30
 * so values like 24.95 or 29.95 still get a category.
 */
function getCategory(bmi) {
  if (bmi < 18.5) return { key: 'underweight', label: 'Underweight' };
  if (bmi < 25) return { key: 'normal', label: 'Normal weight' };
  if (bmi < 30) return { key: 'overweight', label: 'Overweight' };
  return { key: 'obese', label: 'Obese' };
}

module.exports = { validateInput, calculateBmi, getCategory };

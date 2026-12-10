// Builds the HTML page as a string (no template engine needed).

// Escape user input before putting it into HTML (protects against XSS).
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Position of the marker on the scale (scale shows BMI from 15 to 40).
function markerPosition(bmi) {
  const min = 15;
  const max = 40;
  const clamped = Math.min(Math.max(bmi, min), max);
  return ((clamped - min) / (max - min)) * 100;
}

function renderErrors(errors) {
  if (!errors || errors.length === 0) return '';
  const items = errors.map((e) => `<li>${escapeHtml(e)}</li>`).join('');
  return `
    <div class="errors" role="alert">
      <p>Please fix the following:</p>
      <ul>${items}</ul>
    </div>`;
}

function renderResult(result) {
  if (!result) {
    return `
      <section class="panel panel--hint" aria-label="BMI categories">
        <h2>BMI categories</h2>
        <table class="ranges">
          <tr><td><span class="dot dot--underweight"></span>Underweight</td><td>below 18.5</td></tr>
          <tr><td><span class="dot dot--normal"></span>Normal weight</td><td>18.5 – 24.9</td></tr>
          <tr><td><span class="dot dot--overweight"></span>Overweight</td><td>25 – 29.9</td></tr>
          <tr><td><span class="dot dot--obese"></span>Obese</td><td>30 and above</td></tr>
        </table>
        <p class="note">BMI = weight (kg) / height² (m)</p>
      </section>`;
  }

  const { bmi, category } = result;

  return `
    <section class="panel result result--${category.key}" aria-live="polite">
      <p class="result__label">Your BMI</p>
      <p class="result__value">${bmi.toFixed(1)}</p>
      <p class="result__category">${escapeHtml(category.label)}</p>
      <div class="scale" aria-hidden="true">
        <span class="scale__seg scale__seg--underweight"></span>
        <span class="scale__seg scale__seg--normal"></span>
        <span class="scale__seg scale__seg--overweight"></span>
        <span class="scale__seg scale__seg--obese"></span>
        <span class="scale__marker" style="left: ${markerPosition(bmi).toFixed(1)}%"></span>
      </div>
      <div class="scale__ticks" aria-hidden="true">
        <span>15</span><span>18.5</span><span>25</span><span>30</span><span>40</span>
      </div>
    </section>`;
}

function renderPage({ values = {}, errors = [], result = null } = {}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <main class="page">
    <header class="page__header">
      <h1>BMI Calculator</h1>
      <p>Enter your weight and height to find your Body Mass Index.</p>
    </header>

    <div class="layout">
      <form class="panel form" method="POST" action="/calculate-bmi" novalidate>
        ${renderErrors(errors)}
        <div class="client-error" role="alert" hidden></div>

        <label class="field">
          <span class="field__label">Weight</span>
          <span class="field__control">
            <input type="number" name="weight" id="weight" step="any" min="0" inputmode="decimal"
                   placeholder="70" value="${escapeHtml(values.weight)}">
            <span class="field__unit">kg</span>
          </span>
        </label>

        <label class="field">
          <span class="field__label">Height</span>
          <span class="field__control">
            <input type="number" name="height" id="height" step="any" min="0" inputmode="decimal"
                   placeholder="175" value="${escapeHtml(values.height)}">
            <span class="field__unit">cm</span>
          </span>
        </label>

        <button type="submit" class="button">Calculate BMI</button>
      </form>

      ${renderResult(result)}
    </div>
  </main>

  <script src="/js/form.js"></script>
</body>
</html>`;
}

module.exports = renderPage;

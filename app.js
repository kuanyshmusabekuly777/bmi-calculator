const path = require('path');
const express = require('express');
const bmiRoutes = require('./routes/bmi.routes');

const app = express();

// Parse HTML form submissions (Content-Type: application/x-www-form-urlencoded)
// so the submitted fields are available in req.body.
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, client-side JS) from the "public" folder.
app.use(express.static(path.join(__dirname, 'public')));

// Application routes: GET / and POST /calculate-bmi
app.use('/', bmiRoutes);

// Any other URL: 404
app.use((req, res) => {
  res.status(404).send('Page not found. <a href="/">Back to the calculator</a>');
});

module.exports = app;

const path = require('path');
const express = require('express');
const bmiRoutes = require('./routes/bmi.routes');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

app.use((req, res) => {
  res.status(404).send('Page not found. <a href="/">Back to the calculator</a>');
});

module.exports = app;

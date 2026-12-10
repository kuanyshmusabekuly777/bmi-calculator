// Entry point: starts the HTTP server.
// The Express app itself is configured in app.js.
const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`BMI calculator is running at http://localhost:${PORT}`);
});

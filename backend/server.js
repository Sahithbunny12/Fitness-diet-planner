const express = require('express');
const path = require('path');
const cors = require('cors');
const plans = require('./data');

console.log('SERVER HAS LOADED PLANS FOR:', Object.keys(plans));

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allow cross-origin requests

// This is the key part for serving your HTML, CSS, and JS files
// It tells Express to serve any static files from the '../public' directory
app.use(express.static(path.join(__dirname, '../public')));

// API Endpoint to get plan data
app.get('/api/plans/:muscle', (req, res) => {
  const muscle = req.params.muscle.toLowerCase();
  const data = plans[muscle];

  if (data) {
    res.json(data);
  } else {
    res.status(404).json({ error: `No plan found for muscle: ${muscle}` });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Open this URL in your browser to see the application.');
});
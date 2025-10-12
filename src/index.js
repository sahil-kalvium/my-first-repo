// index.js
const express = require('express');
const app = express();
const port = 3000;

// Define a simple route
app.get('/', (req, res) => {
  console.log("Hey Kalvians, Welcome to this Git & GitHub Essentials course");
  res.send("Hey Kalvians, Welcome to this Git & GitHub Essentials course");
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

const connectDb = require('./db/Connect');
const express = require("express");
const app = express();
var cors = require('cors');
const mongoose = require('mongoose');

// ✅ Import routes
const taskRoutes = require('./routes/taskRoutes');

// Use express.json() with the size limit (50MB) only once
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Enable CORS for all origins
app.use(cors({ origin: "*" }));

// Connect to the database
connectDb('mongodb://127.0.0.1:27017/todoapp');

// ✅ Register routes
app.use('/api/tasks', taskRoutes); // new task routes

// Simple test route
app.get('/', (req, res) => {
  res.send('<p>namaste bhaiya log</p>');
});

// Start the server
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});

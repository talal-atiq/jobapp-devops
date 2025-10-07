const express = require('express');
const app = express();
const cors = require('cors');
const fileUpload = require('express-fileupload');
require('dotenv').config(); // ✅ Load the .env file from the root directory

// Middleware
app.use(express.json({ limit: '10mb' }));

app.use(cors({
  origin: [process.env.FRONTEND_URL, "http://localhost:5173"], // ✅ Allow both production & local
  credentials: true
}));

app.use(fileUpload());

// Routes
const User = require('./routes/UserRoutes');
const Job = require('./routes/JobRoutes');
const Application = require('./routes/ApplicationRoutes');
const Admin = require('./routes/AdminRoutes');
const { errorMiddleware } = require('./middlewares/error');

app.use("/api/v1", User);
app.use("/api/v1", Job);
app.use("/api/v1", Application);
app.use("/api/v1", Admin);

// Test route
app.get("/", (req, res) => {
  res.json("I am working");
});

// Error handling middleware
app.use(errorMiddleware);

module.exports = app;

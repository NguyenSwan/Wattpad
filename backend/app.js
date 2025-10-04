const express = require('express');
const { errorHandler } = require('./utils/errorHandler');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());  // Parse JSON

// Routes
app.use('/api', userRoutes);  // Tất cả API dưới /api

app.use((req, res) => {
  res.status(404).json({ error: 'Không tìm thấy route' });
});

// Global error handler
app.use(errorHandler);

module.exports = app;
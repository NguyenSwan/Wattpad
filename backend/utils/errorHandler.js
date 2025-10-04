// Helper gửi error response chuẩn
const sendError = (res, status, message) => {
  res.status(status).json({ error: message });
};

// Global error handler middleware (dùng trong app.js)
const errorHandler = (err, req, res, next) => {
  console.error('Global error:', err);
  sendError(res, err.status || 500, err.message || 'Lỗi server');
};

module.exports = { sendError, errorHandler };
const { ValidationError } = require("sequelize");

function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (err instanceof ValidationError) {
    return res.status(400).json({ error: err.errors[0].message });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({ error: message });
}

module.exports = errorHandler;
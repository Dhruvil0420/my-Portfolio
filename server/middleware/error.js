export function notFoundHandler(req, res) {
  res.status(404).json({
    error: "Route not found.",
  });
}

export function errorHandler(err, req, res, _next) {
  // Malformed JSON request body
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Invalid JSON payload.",
    });
  }

  console.error("Unhandled server error:", err?.message || err);

  const statusCode =
    Number.isInteger(err?.statusCode) && err.statusCode >= 400 && err.statusCode < 600
      ? err.statusCode
      : 500;

  return res.status(statusCode).json({
    error:
      statusCode === 500
        ? "Something went wrong. Please try again later."
        : err.message,
  });
}

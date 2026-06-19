const validationError = (
  res,
  errors = {},
  message = "Validation Failed"
) => {
  return res.status(422).json({
    success: false,
    message,
    errors,
  });
};

module.exports = {
  validationError,
};
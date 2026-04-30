exports.errorMiddleware = (err, req, res, next) => {
  console.error(err.stack);
}
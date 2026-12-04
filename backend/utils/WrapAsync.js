export const WrapAsync = (fn) => {
  return (req, res, next) => {
    try {
      return Promise.resolve(fn(req, res, next)).catch(next);
    } catch (err) {
      next(err);
      return Promise.resolve();
    }
  };
};

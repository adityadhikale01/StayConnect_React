export default class ExpressError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.statuscode = statusCode;
    this.name = "ExpressError";
  }
}

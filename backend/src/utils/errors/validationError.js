import { StatusCodes } from 'http-status-codes';

class ValidationError extends Error {
  constructor(errorDetails, message) {
    super(message);
    this.name = 'ValidationError';
    this.explanation = errorDetails.error;
    this.statusCode = StatusCodes.BAD_REQUEST;
  }
}
export default ValidationError;

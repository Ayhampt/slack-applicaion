import { StatusCodes } from 'http-status-codes';
import { ZodError } from 'zod';

import { customErrorResponse } from '../utils/common/response.js';

export const validate = (schema) => {
  return async (req, res, next) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (!(error instanceof ZodError)) {
        return next(error);
      }

      const explanation = error.issues.map((issue) => issue.message);

      return res.status(StatusCodes.BAD_REQUEST).json(
        customErrorResponse({
          message: 'validation error',
          explanation,
        })
      );
    }
  };
};

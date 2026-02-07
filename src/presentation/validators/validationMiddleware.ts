import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { ValidationError } from "../../domain/errors/BaseError";

export const validate = (schema: ZodSchema) => {
  return async (req: Request, _: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      next();
    } catch (err: unknown) {
      if (err instanceof ZodError) {
        const message = err.issues.map((issue) => issue.message).join(", ");

        return next(new ValidationError(message));
      }

      return next(err);
    }
  };
};

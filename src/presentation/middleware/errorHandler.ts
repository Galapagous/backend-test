import { Request, Response, NextFunction } from "express";
import { BaseError } from "../../domain/errors/BaseError";

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (error instanceof BaseError) {
    res.status(error.statusCode).json({
      success: false,
      from: req.baseUrl,
      message: error.message,
      ...(process.env.NODE_ENV === "development" && { stack: error.stack }),
    });
    return;
  }

  // Unexpected errors
  console.error("Unexpected error:", error);
  res.status(500).json({
    success: false,
    message: "An unexpected error occurred",
    ...(process.env.NODE_ENV === "development" && {
      error: error.message,
      stack: error.stack,
    }),
  });
};

export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>,
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

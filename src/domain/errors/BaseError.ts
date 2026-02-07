export abstract class BaseError extends Error {
  constructor(
    public readonly message: string,
    public readonly statusCode: number,
    public readonly isOperational: boolean = true,
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this);
  }
}

export class NotFoundError extends BaseError {
  constructor(message: string = "Resource not found") {
    super(message, 404);
  }
}

export class ValidationError extends BaseError {
  constructor(message: string = "Validation failed") {
    super(message, 400);
  }
}

export class UnauthorizedError extends BaseError {
  constructor(message: string = "Unauthorized") {
    super(message, 401);
  }
}

export class ConflictError extends BaseError {
  constructor(message: string = "Resource already exists") {
    super(message, 409);
  }
}

export class InternalError extends BaseError {
  constructor(message: string = "Internal server error") {
    super(message, 500, false);
  }
}

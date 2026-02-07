export const ErrorMessages = {
  // User errors
  USER_NOT_FOUND: "User not found",
  USER_ALREADY_EXISTS: "User with this email already exists",
  INVALID_CREDENTIALS: "Invalid email or password",

  // Validation errors
  INVALID_EMAIL: "Invalid email format",
  INVALID_PASSWORD:
    "Password must be at least 8 characters with uppercase, lowercase, and number",
  REQUIRED_FIELD: "This field is required",
  INVALID_ID: "Invalid ID format",

  // Auth errors
  UNAUTHORIZED: "Unauthorized access",
  TOKEN_EXPIRED: "Token has expired",
  INVALID_TOKEN: "Invalid token",

  // Server errors
  INTERNAL_SERVER_ERROR: "An unexpected error occurred",
  DATABASE_ERROR: "Database operation failed",

  // Generic
  RESOURCE_NOT_FOUND: "Resource not found",
  OPERATION_FAILED: "Operation failed",
} as const;

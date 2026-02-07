import { Request, Response, NextFunction } from "express";
import { tokenService } from "../../shared/utils/tokenService";
import { UnauthorizedError } from "../../domain/errors/BaseError";
import { AuthenticatedRequest } from "../../shared/types/api.types";

/**
 * Extract token from Authorization header
 */
const extractToken = (authHeader?: string): string => {
  if (!authHeader) {
    throw new UnauthorizedError("No authorization header provided");
  }

  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    throw new UnauthorizedError(
      "Invalid authorization header format. Use: Bearer <token>",
    );
  }

  return parts[1];
};

/**
 * Middleware to verify JWT access token
 */
export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  try {
    const token = extractToken(req.headers.authorization);
    const decoded = tokenService.verifyAccessToken(token);

    // Attach user info to request
    (req as AuthenticatedRequest).user = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role || "user",
    };

    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Middleware to verify refresh token
 */
export const authenticateRefreshToken = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  try {
    const token = extractToken(req.headers.authorization);
    const decoded = tokenService.verifyRefreshToken(token);

    (req as AuthenticatedRequest).user = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role || "user",
    };

    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Optional authentication - doesn't fail if no token
 */
export const optionalAuthenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader) {
      const token = extractToken(authHeader);
      const decoded = tokenService.verifyAccessToken(token);

      (req as AuthenticatedRequest).user = {
        id: decoded.userId,
        email: decoded.email,
        role: decoded.role || "user",
      };
    }

    next();
  } catch (error) {
    // Continue without user if token is invalid
    next();
  }
};

/**
 * Role-based authorization middleware
 */
export const authorize = (...allowedRoles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const user = (req as AuthenticatedRequest).user;

    if (!user) {
      next(new UnauthorizedError("Authentication required"));
      return;
    }

    if (!allowedRoles.includes(user.role)) {
      next(new UnauthorizedError("Insufficient permissions"));
      return;
    }

    next();
  };
};

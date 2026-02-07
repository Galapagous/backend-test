import jwt from "jsonwebtoken";
import { TokenPayload, DecodedToken } from "../types/auth.types";
import { UnauthorizedError } from "../../domain/errors/BaseError";

export class TokenService {
  private accessTokenSecret: string;
  private refreshTokenSecret: string;
  private accessTokenExpiry: string;
  private refreshTokenExpiry: string;

  constructor() {
    this.accessTokenSecret =
      process.env.JWT_ACCESS_SECRET || "access-secret-key";
    this.refreshTokenSecret =
      process.env.JWT_REFRESH_SECRET || "refresh-secret-key";
    this.accessTokenExpiry = process.env.JWT_ACCESS_EXPIRY || "3d";
    this.refreshTokenExpiry = process.env.JWT_REFRESH_EXPIRY || "7d";

    // Warn in development if using default secrets
    if (process.env.NODE_ENV !== "production") {
      if (!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET) {
        console.warn(
          "⚠️  Warning: Using default JWT secrets. Set JWT_ACCESS_SECRET and JWT_REFRESH_SECRET in .env",
        );
      }
    }
  }

  /**
   * Generate access token (short-lived)
   */
  generateAccessToken(payload: TokenPayload): string {
    return jwt.sign(
      { userId: payload.userId, email: payload.email },
      this.accessTokenSecret,
      {
        expiresIn: this.accessTokenExpiry as any,
      },
    );
  }

  /**
   * Generate refresh token (long-lived)
   */
  generateRefreshToken(payload: TokenPayload): string {
    return jwt.sign(
      { userId: payload.userId, email: payload.email },
      this.refreshTokenSecret,
      {
        expiresIn: this.refreshTokenExpiry as any,
      },
    );
  }

  /**
   * Generate both access and refresh tokens
   */
  generateTokenPair(payload: TokenPayload): {
    accessToken: string;
    refreshToken: string;
  } {
    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload),
    };
  }

  /**
   * Verify access token
   */
  verifyAccessToken(token: string): DecodedToken {
    try {
      const decoded = jwt.verify(token, this.accessTokenSecret) as DecodedToken;
      return decoded;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new UnauthorizedError("Access token has expired");
      }
      if (error instanceof jwt.JsonWebTokenError) {
        throw new UnauthorizedError("Invalid access token");
      }
      throw new UnauthorizedError("Token verification failed");
    }
  }

  /**
   * Verify refresh token
   */
  verifyRefreshToken(token: string): DecodedToken {
    try {
      const decoded = jwt.verify(
        token,
        this.refreshTokenSecret,
      ) as DecodedToken;
      return decoded;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new UnauthorizedError("Refresh token has expired");
      }
      if (error instanceof jwt.JsonWebTokenError) {
        throw new UnauthorizedError("Invalid refresh token");
      }
      throw new UnauthorizedError("Token verification failed");
    }
  }

  /**
   * Decode token without verification (useful for debugging)
   */
  decodeToken(token: string): DecodedToken | null {
    try {
      return jwt.decode(token) as DecodedToken;
    } catch {
      return null;
    }
  }

  /**
   * Check if token is expired
   */
  isTokenExpired(token: string): boolean {
    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) return true;

    return Date.now() >= decoded.exp * 1000;
  }

  /**
   * Get token expiry date
   */
  getTokenExpiry(token: string): Date | null {
    const decoded = this.decodeToken(token);
    if (!decoded || !decoded.exp) return null;

    return new Date(decoded.exp * 1000);
  }
}

// Export singleton instance
export const tokenService = new TokenService();

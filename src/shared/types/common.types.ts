// Common types used across the application

export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

export interface Timestamps {
  createdAt: Date;
  updatedAt: Date;
}

export type ID = string;

import { ObjectId } from "mongodb";

// Common database document structure
export interface BaseDocument {
  _id?: ObjectId;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
}

// Soft delete support
export interface SoftDeletable {
  deletedAt: Date | null;
  isDeleted: boolean;
}

// Query options
export interface QueryOptions {
  limit?: number;
  skip?: number;
  sort?: Record<string, 1 | -1>;
  projection?: Record<string, 0 | 1>;
}

import { Request } from "express";

// Extended Express Request with user context
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    // role: string;
  };
}

export interface QueryParams {
  page?: string;
  limit?: string;
  sort?: string;
  order?: "asc" | "desc";
  search?: string;
}

export enum SortOrder {
  ASC = "asc",
  DESC = "desc",
}

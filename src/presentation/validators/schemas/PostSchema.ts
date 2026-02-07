import { z } from "zod";
import { PostStatus } from "../../../domain/entities/Post";

export const createPostSchema = z.object({
  body: z.object({
    title: z
      .string()
      .min(3, "Title must be at least 3 characters")
      .max(200, "Title too long"),
    content: z.string().min(10, "Content must be at least 10 characters"),
    tags: z.array(z.string()).optional().default([]),
    status: z.nativeEnum(PostStatus).optional().default(PostStatus.DRAFT),
  }),
});

export const updatePostSchema = z.object({
  body: z.object({
    title: z.string().min(3).max(200).optional(),
    content: z.string().min(10).optional(),
    tags: z.array(z.string()).optional(),
    status: z.nativeEnum(PostStatus).optional(),
  }),
  params: z.object({
    id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid post ID"),
  }),
});

export const getPostByIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid post ID"),
  }),
});

export const getPostBySlugSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Slug is required"),
  }),
});

export const getPostsSchema = z.object({
  query: z.object({
    page: z.coerce.number().min(1).optional().default(1),
    limit: z.coerce.number().min(1).max(100).optional().default(10),
    search: z.string().optional(),
    tag: z.string().optional(),
    author: z
      .string()
      .regex(/^[a-f\d]{24}$/i, "Invalid author ID")
      .optional(),
    status: z.nativeEnum(PostStatus).optional(),
  }),
});

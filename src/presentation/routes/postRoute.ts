import { Router } from "express";
import { PostController } from "../controller/PostController";
import { asyncHandler } from "../middleware/errorHandler";
import {
  authenticate,
  optionalAuthenticate,
} from "../middleware/authmiddleware";
import { validate } from "../validators";
import {
  createPostSchema,
  updatePostSchema,
  getPostByIdSchema,
  getPostBySlugSchema,
  getPostsSchema,
} from "../validators/schemas/PostSchema";

export const createPostRoutes = (postController: PostController): Router => {
  const router = Router();

  // Public routes
  router.get(
    "/",
    optionalAuthenticate, // Optional auth to allow status filtering
    validate(getPostsSchema),
    asyncHandler(postController.getPosts),
  );

  router.get(
    "/:slug",
    validate(getPostBySlugSchema),
    asyncHandler(postController.getPostBySlug),
  );

  // Protected routes
  router.post(
    "/",
    authenticate,
    validate(createPostSchema),
    asyncHandler(postController.createPost),
  );

  router.put(
    "/:id",
    authenticate,
    validate(updatePostSchema),
    asyncHandler(postController.updatePost),
  );

  router.delete(
    "/:id",
    authenticate,
    validate(getPostByIdSchema),
    asyncHandler(postController.deletePost),
  );

  return router;
};

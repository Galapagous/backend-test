import { Response } from "express";
import { AuthenticatedRequest } from "../../shared/types/api.types";
import { CreatePostUseCase } from "../../application/user-cases/post/CreatePostUseCase";
import { GetPostsUseCase } from "../../application/user-cases/post/GetPostUseCase";
import { GetPostBySlugUseCase } from "../../application/user-cases/post/GetPostBySlugUseCase";
import { UpdatePostUseCase } from "../../application/user-cases/post/UpdatePostUseCase";
import { DeletePostUseCase } from "../../application/user-cases/post/DeletePostUseCase";

export class PostController {
  constructor(
    private createPostUseCase: CreatePostUseCase,
    private getPostsUseCase: GetPostsUseCase,
    private getPostBySlugUseCase: GetPostBySlugUseCase,
    private updatePostUseCase: UpdatePostUseCase,
    private deletePostUseCase: DeletePostUseCase,
  ) {}

  createPost = async (
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> => {
    const post = await this.createPostUseCase.execute(req.body, req.user!.id);

    res.status(201).json({
      success: true,
      data: post,
    });
  };

  getPosts = async (
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> => {
    const isAuthenticated = !!req.user;
    const result = await this.getPostsUseCase.execute(
      req.query,
      isAuthenticated,
    );

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    });
  };

  getPostBySlug = async (
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> => {
    const post = await this.getPostBySlugUseCase.execute(
      req.params.slug as string,
    );

    res.status(200).json({
      success: true,
      data: post,
    });
  };

  updatePost = async (
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> => {
    const post = await this.updatePostUseCase.execute(
      req.params.id as string,
      req.body,
      req.user!.id,
    );

    res.status(200).json({
      success: true,
      data: post,
    });
  };

  deletePost = async (
    req: AuthenticatedRequest,
    res: Response,
  ): Promise<void> => {
    await this.deletePostUseCase.execute(req.params.id as string, req.user!.id);

    res.status(204).send();
  };
}

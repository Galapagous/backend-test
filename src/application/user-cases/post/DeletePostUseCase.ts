import { IPostRepository } from "../../../domain/repositories/IPostRepository";
import {
  NotFoundError,
  UnauthorizedError,
} from "../../../domain/errors/BaseError";

export class DeletePostUseCase {
  constructor(private postRepository: IPostRepository) {}

  async execute(postId: string, userId: string): Promise<void> {
    const post = await this.postRepository.findById(postId);

    if (!post || post.isDeleted()) {
      throw new NotFoundError("Post not found");
    }

    // Check if user is the author
    if (post.authorId !== userId) {
      throw new UnauthorizedError("Only the author can delete this post");
    }

    await this.postRepository.softDelete(postId);
  }
}

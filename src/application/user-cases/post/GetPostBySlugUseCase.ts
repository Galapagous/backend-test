import { IPostRepository } from "../../../domain/repositories/IPostRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepositories";
import { NotFoundError } from "../../../domain/errors/BaseError";
import { PostResponseDTO } from "../../dto/PostDTO";

export class GetPostBySlugUseCase {
  constructor(
    private postRepository: IPostRepository,
    private userRepository: IUserRepository,
  ) {}

  async execute(slug: string): Promise<PostResponseDTO> {
    const post = await this.postRepository.findBySlug(slug);

    if (!post || post.isDeleted() || !post.isPublished()) {
      throw new NotFoundError("Post not found");
    }

    const author = await this.userRepository.findById(post.authorId);

    return {
      id: post.id!,
      title: post.title,
      slug: post.slug,
      content: post.content,
      authorId: post.authorId,
      author: author
        ? {
            id: author.id!,
            name: author.name,
            email: author.email,
          }
        : undefined,
      status: post.status,
      tags: post.tags,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
    };
  }
}

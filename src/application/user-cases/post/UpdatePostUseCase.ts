import { IPostRepository } from "../../../domain/repositories/IPostRepository";
import {
  NotFoundError,
  UnauthorizedError,
} from "../../../domain/errors/BaseError";
import { UpdatePostDTO, PostResponseDTO } from "../../dto/PostDTO";
import { SlugGenerator } from "../../../shared/utils/slugGenerator";
import { IUserRepository } from "../../../domain/repositories/IUserRepositories";

export class UpdatePostUseCase {
  constructor(
    private postRepository: IPostRepository,
    private userRepository: IUserRepository,
  ) {}

  async execute(
    postId: string,
    dto: UpdatePostDTO,
    userId: string,
  ): Promise<PostResponseDTO> {
    const post = await this.postRepository.findById(postId);

    if (!post || post.isDeleted()) {
      throw new NotFoundError("Post not found");
    }

    // Check if user is the author
    if (post.authorId !== userId) {
      throw new UnauthorizedError("Only the author can update this post");
    }

    // Generate new slug if title changed
    let newSlug = post.slug;
    if (dto.title && dto.title !== post.title) {
      newSlug = await SlugGenerator.generateUnique(dto.title, async (s) =>
        this.postRepository.isSlugUnique(s, postId),
      );
    }

    // Update post
    const updatedPost = post.update({
      title: dto.title,
      slug: newSlug,
      content: dto.content,
      status: dto.status,
      tags: dto.tags,
    });

    const savedPost = await this.postRepository.update(updatedPost);

    const author = await this.userRepository.findById(savedPost.authorId);

    return {
      id: savedPost.id!,
      title: savedPost.title,
      slug: savedPost.slug,
      content: savedPost.content,
      authorId: savedPost.authorId,
      author: author
        ? {
            id: author.id!,
            name: author.name,
            email: author.email,
          }
        : undefined,
      status: savedPost.status,
      tags: savedPost.tags,
      createdAt: savedPost.createdAt,
      updatedAt: savedPost.updatedAt,
    };
  }
}

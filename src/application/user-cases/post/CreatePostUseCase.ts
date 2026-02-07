import { Post, PostStatus } from "../../../domain/entities/Post";
import { IPostRepository } from "../../../domain/repositories/IPostRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepositories";
import { NotFoundError } from "../../../domain/errors/BaseError";
import { CreatePostDTO, PostResponseDTO } from "../../dto/PostDTO";
import { SlugGenerator } from "../../../shared/utils/slugGenerator";

export class CreatePostUseCase {
  constructor(
    private postRepository: IPostRepository,
    private userRepository: IUserRepository,
  ) {}

  async execute(
    dto: CreatePostDTO,
    authorId: string,
  ): Promise<PostResponseDTO> {
    // Verify author exists
    const author = await this.userRepository.findById(authorId);
    if (!author) {
      throw new NotFoundError("Author not found");
    }

    // Generate unique slug
    const slug = await SlugGenerator.generateUnique(dto.title, async (s) =>
      this.postRepository.isSlugUnique(s),
    );

    // Create post entity
    const post = Post.create({
      title: dto.title,
      slug,
      content: dto.content,
      authorId,
      status: dto.status || PostStatus.DRAFT,
      tags: dto.tags || [],
    });

    // Save to repository
    const savedPost = await this.postRepository.create(post);

    return {
      id: savedPost.id!,
      title: savedPost.title,
      slug: savedPost.slug,
      content: savedPost.content,
      authorId: savedPost.authorId,
      author: {
        id: author.id!,
        name: author.name,
        email: author.email,
      },
      status: savedPost.status,
      tags: savedPost.tags,
      createdAt: savedPost.createdAt,
      updatedAt: savedPost.updatedAt,
    };
  }
}

import { IPostRepository } from "../../../domain/repositories/IPostRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepositories";
import { PostStatus } from "../../../domain/entities/Post";
import { PostFiltersDTO, PostResponseDTO } from "../../dto/PostDTO";
import { PaginatedResponse } from "../../../shared/types";

export class GetPostsUseCase {
  constructor(
    private postRepository: IPostRepository,
    private userRepository: IUserRepository,
  ) {}

  async execute(
    filters: PostFiltersDTO,
    isAuthenticated: boolean = false,
  ): Promise<PaginatedResponse<PostResponseDTO>> {
    const page = filters.page || 1;
    const limit = Math.min(filters.limit || 10, 100); // Max 100 per page
    const offset = (page - 1) * limit;

    // Only authenticated users can filter by status
    const status = isAuthenticated ? filters.status : PostStatus.PUBLISHED;

    const { posts, total } = await this.postRepository.findAll(
      {
        search: filters.search,
        tag: filters.tag,
        author: filters.author,
        status,
        includeDeleted: false,
      },
      limit,
      offset,
    );

    // Fetch authors for all posts
    const authorIds = [...new Set(posts.map((p) => p.authorId))];
    const authors = await Promise.all(
      authorIds.map((id) => this.userRepository.findById(id)),
    );
    const authorsMap = new Map(
      authors.filter((a) => a !== null).map((a) => [a!.id, a!]),
    );

    const postDTOs: PostResponseDTO[] = posts.map((post) => {
      const author = authorsMap.get(post.authorId);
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
    });

    return {
      data: postDTOs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}

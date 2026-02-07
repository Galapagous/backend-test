import { Post } from "../entities/Post";
import { PostStatus } from "../entities/Post";

export interface PostFilters {
  search?: string;
  tag?: string;
  author?: string;
  status?: PostStatus;
  includeDeleted?: boolean;
}

export interface IPostRepository {
  findById(id: string): Promise<Post | null>;
  findBySlug(slug: string): Promise<Post | null>;
  create(post: Post): Promise<Post>;
  update(post: Post): Promise<Post>;
  softDelete(id: string): Promise<boolean>;
  findAll(
    filters: PostFilters,
    limit?: number,
    offset?: number,
  ): Promise<{ posts: Post[]; total: number }>;
  isSlugUnique(slug: string, excludeId?: string): Promise<boolean>;
}

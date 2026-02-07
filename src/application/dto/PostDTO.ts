import { PostStatus } from "../../domain/entities/Post";

export interface CreatePostDTO {
  title: string;
  content: string;
  tags?: string[];
  status?: PostStatus;
}

export interface UpdatePostDTO {
  title?: string;
  content?: string;
  tags?: string[];
  status?: PostStatus;
}

export interface PostResponseDTO {
  id: string;
  title: string;
  slug: string;
  content: string;
  authorId: string;
  author?: {
    id: string;
    name: string;
    email: string;
  };
  status: PostStatus;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PostFiltersDTO {
  page?: number;
  limit?: number;
  search?: string;
  tag?: string;
  author?: string;
  status?: PostStatus;
}

export enum PostStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
}

export interface PostProps {
  id?: string;
  title: string;
  slug: string;
  content: string;
  authorId: string;
  status: PostStatus;
  tags: string[];
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export class Post {
  private constructor(
    public readonly id: string | undefined,
    public readonly title: string,
    public readonly slug: string,
    public readonly content: string,
    public readonly authorId: string,
    public readonly status: PostStatus,
    public readonly tags: string[],
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt: Date | null,
  ) {}

  static create(props: PostProps): Post {
    return new Post(
      props.id,
      props.title,
      props.slug,
      props.content,
      props.authorId,
      props.status,
      props.tags,
      props.createdAt || new Date(),
      props.updatedAt || new Date(),
      props.deletedAt || null,
    );
  }

  update(
    updates: Partial<
      Pick<PostProps, "title" | "slug" | "content" | "status" | "tags">
    >,
  ): Post {
    return new Post(
      this.id,
      updates.title ?? this.title,
      updates.slug ?? this.slug,
      updates.content ?? this.content,
      this.authorId,
      updates.status ?? this.status,
      updates.tags ?? this.tags,
      this.createdAt,
      new Date(),
      this.deletedAt,
    );
  }

  softDelete(): Post {
    return new Post(
      this.id,
      this.title,
      this.slug,
      this.content,
      this.authorId,
      this.status,
      this.tags,
      this.createdAt,
      new Date(),
      new Date(),
    );
  }

  publish(): Post {
    return new Post(
      this.id,
      this.title,
      this.slug,
      this.content,
      this.authorId,
      PostStatus.PUBLISHED,
      this.tags,
      this.createdAt,
      new Date(),
      this.deletedAt,
    );
  }

  isDeleted(): boolean {
    return this.deletedAt !== null;
  }

  isPublished(): boolean {
    return this.status === PostStatus.PUBLISHED;
  }
}

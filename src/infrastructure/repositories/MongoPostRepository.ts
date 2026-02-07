import { Collection, ObjectId } from "mongodb";
import { Post, PostStatus } from "../../domain/entities/Post";
import {
  IPostRepository,
  PostFilters,
} from "../../domain/repositories/IPostRepository";
import { Database } from "../config/database";

interface PostDocument {
  _id?: ObjectId;
  title: string;
  slug: string;
  content: string;
  authorId: string;
  status: PostStatus;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export class MongoPostRepository implements IPostRepository {
  private collection: Collection<PostDocument>;

  constructor(database: Database) {
    this.collection = database.getDb().collection<PostDocument>("posts");
    this.createIndexes();
  }

  private async createIndexes(): Promise<void> {
    await this.collection.createIndex({ slug: 1 }, { unique: true });
    await this.collection.createIndex({ authorId: 1 });
    await this.collection.createIndex({ status: 1 });
    await this.collection.createIndex({ tags: 1 });
    await this.collection.createIndex({ deletedAt: 1 });
    await this.collection.createIndex(
      { title: "text", content: "text" },
      { weights: { title: 2, content: 1 } },
    );
  }

  private toEntity(doc: PostDocument): Post {
    return Post.create({
      id: doc._id?.toString(),
      title: doc.title,
      slug: doc.slug,
      content: doc.content,
      authorId: doc.authorId,
      status: doc.status,
      tags: doc.tags,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      deletedAt: doc.deletedAt,
    });
  }

  private toDocument(post: Post): PostDocument {
    const doc: PostDocument = {
      title: post.title,
      slug: post.slug,
      content: post.content,
      authorId: post.authorId,
      status: post.status,
      tags: post.tags,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      deletedAt: post.deletedAt,
    };

    if (post.id) {
      doc._id = new ObjectId(post.id);
    }

    return doc;
  }

  async findById(id: string): Promise<Post | null> {
    const doc = await this.collection.findOne({ _id: new ObjectId(id) });
    return doc ? this.toEntity(doc) : null;
  }

  async findBySlug(slug: string): Promise<Post | null> {
    const doc = await this.collection.findOne({ slug });
    return doc ? this.toEntity(doc) : null;
  }

  async create(post: Post): Promise<Post> {
    const doc = this.toDocument(post);
    const result = await this.collection.insertOne(doc);
    doc._id = result.insertedId;
    return this.toEntity(doc);
  }

  async update(post: Post): Promise<Post> {
    if (!post.id) {
      throw new Error("Post ID is required for update");
    }

    const doc = this.toDocument(post);
    await this.collection.updateOne(
      { _id: new ObjectId(post.id) },
      { $set: doc },
    );
    return post;
  }

  async softDelete(id: string): Promise<boolean> {
    const result = await this.collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { deletedAt: new Date(), updatedAt: new Date() } },
    );
    return result.modifiedCount > 0;
  }

  async findAll(
    filters: PostFilters,
    limit: number = 10,
    offset: number = 0,
  ): Promise<{ posts: Post[]; total: number }> {
    const query: any = {};

    // Filter deleted posts
    if (!filters.includeDeleted) {
      query.deletedAt = null;
    }

    // Status filter
    if (filters.status) {
      query.status = filters.status;
    }

    // Author filter
    if (filters.author) {
      query.authorId = filters.author;
    }

    // Tag filter
    if (filters.tag) {
      query.tags = filters.tag;
    }

    // Search filter (text search)
    if (filters.search) {
      query.$text = { $search: filters.search };
    }

    const [docs, total] = await Promise.all([
      this.collection
        .find(query)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .toArray(),
      this.collection.countDocuments(query),
    ]);

    return {
      posts: docs.map((doc) => this.toEntity(doc)),
      total,
    };
  }

  async isSlugUnique(slug: string, excludeId?: string): Promise<boolean> {
    const query: any = { slug };
    if (excludeId) {
      query._id = { $ne: new ObjectId(excludeId) };
    }
    const count = await this.collection.countDocuments(query);
    return count === 0;
  }
}

import { Collection, ObjectId } from "mongodb";
import { User } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepositories";
import { Database } from "../config/database";

interface UserDocument {
  _id?: ObjectId;
  email: string;
  name: string;
  password: string;
  createdAt: Date;
}

export class MongoUserRepository implements IUserRepository {
  private collection: Collection<UserDocument>;

  constructor(database: Database) {
    this.collection = database.getDb().collection<UserDocument>("users");
  }

  private toEntity(doc: UserDocument): User {
    return User.create({
      id: doc._id?.toString(),
      email: doc.email,
      name: doc.name,
      password: doc.password,
      createdAt: doc.createdAt,
    });
  }

  private toDocument(user: User): UserDocument {
    const doc: UserDocument = {
      email: user.email,
      name: user.name,
      password: user.password,
      createdAt: user.createdAt,
    };

    if (user.id) {
      doc._id = new ObjectId(user.id);
    }

    return doc;
  }

  async findById(id: string): Promise<User | null> {
    const doc = await this.collection.findOne({ _id: new ObjectId(id) });
    return doc ? this.toEntity(doc) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const doc = await this.collection.findOne({ email });
    return doc ? this.toEntity(doc) : null;
  }

  async create(user: User): Promise<User> {
    const doc = this.toDocument(user);
    const result = await this.collection.insertOne(doc);
    doc._id = result.insertedId;
    return this.toEntity(doc);
  }

  async update(user: User): Promise<User> {
    if (!user.id) {
      throw new Error("User ID is required for update");
    }

    const doc = this.toDocument(user);
    await this.collection.updateOne(
      { _id: new ObjectId(user.id) },
      { $set: doc },
    );
    return user;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.collection.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }

  async findAll(limit: number = 10, offset: number = 0): Promise<User[]> {
    const docs = await this.collection
      .find()
      .skip(offset)
      .limit(limit)
      .toArray();
    return docs.map((doc) => this.toEntity(doc));
  }
}

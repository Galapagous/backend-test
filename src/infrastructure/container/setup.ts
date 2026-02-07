import { Container } from "./Container";
import { Database } from "../config/database";
import { MongoUserRepository } from "../repositories/MongoUserRepository";
import { CreateUserUseCase } from "../../application/user-cases/auth/CreateUserUseCase";
import { IUserRepository } from "../../domain/repositories/IUserRepositories";
import { UserController } from "../../presentation/controller/UserController";
import { LoginUserUseCase } from "../../application/user-cases/auth/LoginUserUseCase";
import { MongoPostRepository } from "../repositories/MongoPostRepository";
import { CreatePostUseCase } from "../../application/user-cases/post/CreatePostUseCase";
import { IPostRepository } from "../../domain/repositories/IPostRepository";
import { GetPostsUseCase } from "../../application/user-cases/post/GetPostUseCase";
import { GetPostBySlugUseCase } from "../../application/user-cases/post/GetPostBySlugUseCase";
import { UpdatePostUseCase } from "../../application/user-cases/post/UpdatePostUseCase";
import { DeletePostUseCase } from "../../application/user-cases/post/DeletePostUseCase";
import { PostController } from "../../presentation/controller/PostController";

export const setupContainer = (): Container => {
  const container = new Container();

  // Register Database (singleton)
  const database = Database.getInstance();
  container.register("Database", database);

  // Register Repositories
  container.registerFactory("UserRepository", () => {
    const db = container.resolve<Database>("Database");
    return new MongoUserRepository(db);
  });

  // Post Repository
  container.registerFactory("PostRepository", () => {
    const db = container.resolve<Database>("Database");
    return new MongoPostRepository(db);
  });

  // Register Use Cases
  container.registerFactory("CreateUserUseCase", () => {
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new CreateUserUseCase(userRepo);
  });

  container.registerFactory("LoginUserUseCase", () => {
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new LoginUserUseCase(userRepo);
  });

  // Post Use Cases
  container.registerFactory("CreatePostUseCase", () => {
    const postRepo: IPostRepository = container.resolve("PostRepository");
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new CreatePostUseCase(postRepo, userRepo);
  });

  container.registerFactory("GetPostsUseCase", () => {
    const postRepo: IPostRepository = container.resolve("PostRepository");
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new GetPostsUseCase(postRepo, userRepo);
  });

  container.registerFactory("GetPostBySlugUseCase", () => {
    const postRepo: IPostRepository = container.resolve("PostRepository");
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new GetPostBySlugUseCase(postRepo, userRepo);
  });

  container.registerFactory("UpdatePostUseCase", () => {
    const postRepo: IPostRepository = container.resolve("PostRepository");
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new UpdatePostUseCase(postRepo, userRepo);
  });

  container.registerFactory("DeletePostUseCase", () => {
    const postRepo: IPostRepository = container.resolve("PostRepository");
    return new DeletePostUseCase(postRepo);
  });

  // Register Controllers
  container.registerFactory("UserController", () => {
    const createUserUseCase: CreateUserUseCase =
      container.resolve("CreateUserUseCase");
    const loginUserUseCase: LoginUserUseCase =
      container.resolve("LoginUserUseCase");
    return new UserController(createUserUseCase, loginUserUseCase);
  });

  // Post Controller
  container.registerFactory("PostController", () => {
    const createPostUseCase = container.resolve("CreatePostUseCase");
    const getPostsUseCase = container.resolve("GetPostsUseCase");
    const getPostBySlugUseCase = container.resolve("GetPostBySlugUseCase");
    const updatePostUseCase = container.resolve("UpdatePostUseCase");
    const deletePostUseCase = container.resolve("DeletePostUseCase");

    return new PostController(
      createPostUseCase as unknown as CreatePostUseCase,
      getPostsUseCase as unknown as GetPostsUseCase,
      getPostBySlugUseCase as unknown as GetPostBySlugUseCase,
      updatePostUseCase as unknown as UpdatePostUseCase,
      deletePostUseCase as unknown as DeletePostUseCase,
    );
  });

  return container;
};

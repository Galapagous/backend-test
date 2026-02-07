import { Container } from "./Container";
import { Database } from "../config/database";
import { MongoUserRepository } from "../repositories/MongoUserRepository";
import { CreateUserUseCase } from "../../application/user-cases/auth/CreateUserUseCase";
import { IUserRepository } from "../../domain/repositories/IUserRepositories";
import { UserController } from "../../presentation/controller/UserController";
import { LoginUserUseCase } from "../../application/user-cases/auth/LoginUserUseCase";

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

  // Register Use Cases
  container.registerFactory("CreateUserUseCase", () => {
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new CreateUserUseCase(userRepo);
  });

  container.registerFactory("LoginUserUseCase", () => {
    const userRepo: IUserRepository = container.resolve("UserRepository");
    return new LoginUserUseCase(userRepo);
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
    const createUserUseCase: CreateUserUseCase =
      container.resolve("CreateUserUseCase");
    const loginUserUseCase: LoginUserUseCase =
      container.resolve("LoginUserUseCase");
    return new UserController(createUserUseCase, loginUserUseCase);
  });

  return container;
};

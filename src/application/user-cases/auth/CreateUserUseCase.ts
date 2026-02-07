import { User } from "../../../domain/entities/User";
import { IUserRepository } from "../../../domain/repositories/IUserRepositories";
import { ConflictError } from "../../../domain/errors/BaseError";
import { CreateUserDTO, UserResponseDTO } from "../../dto/UserDTO";
import { logger, PasswordHasher } from "../../../shared/utils";

export class CreateUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(dto: CreateUserDTO): Promise<UserResponseDTO> {
    logger.info("Executing CreateUserUseCase with data:", dto);
    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictError("User with this email already exists");
    }

    // Hash password
    const hashedPassword = await PasswordHasher.hash(dto.password);

    // Create user entity
    const user = User.create({
      email: dto.email,
      name: dto.name,
      password: hashedPassword,
    });

    // Save to repository
    const savedUser = await this.userRepository.create(user);

    // Return DTO (without password)
    return {
      id: savedUser.id!,
      email: savedUser.email,
      name: savedUser.name,
      createdAt: savedUser.createdAt,
    };
  }
}

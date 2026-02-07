import { NotFoundError } from "../../../domain/errors/BaseError";
import { IUserRepository } from "../../../domain/repositories/IUserRepositories";
import { UserResponseDTO } from "../../dto/UserDTO";

export class GetUserUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<UserResponseDTO> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError("User not found");
    }

    return {
      id: user.id!,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    };
  }
}

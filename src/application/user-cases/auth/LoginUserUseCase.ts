import { NotFoundError } from "../../../domain/errors/BaseError";
import { IUserRepository } from "../../../domain/repositories/IUserRepositories";
import { logger, PasswordHasher } from "../../../shared/utils";
import { LoginUserDTO } from "../../dto/UserDTO";
import { TokenService } from "../../../shared/utils/tokenService";

interface LoginResponse {
  user: {
    id: string;
    email: string;
    name: string;
  };
  accessToken: string;
  //   refreshToken: string;
}

export class LoginUserUseCase {
  private tokenService: TokenService;

  constructor(private userRepository: IUserRepository) {
    this.tokenService = new TokenService();
  }

  async execute(dto: LoginUserDTO): Promise<LoginResponse> {
    logger.info("Executing LoginUserUseCase with data:", dto);

    const user = await this.userRepository.findByEmail(dto.email);
    if (!user) {
      throw new NotFoundError("Invalid email or password");
    }

    // Verify password
    const passwordMatch = await PasswordHasher.verify(
      dto.password,
      user.password,
    );
    if (!passwordMatch) {
      throw new NotFoundError("Invalid email or password");
    }

    // Generate tokens
    const tokens = this.tokenService.generateTokenPair({
      userId: user.id!,
      email: user.email,
    });

    return {
      user: {
        id: user.id!,
        email: user.email,
        name: user.name,
      },
      accessToken: tokens.accessToken,
    };
  }
}

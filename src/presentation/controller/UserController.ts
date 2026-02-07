import { Request, Response } from "express";
import { CreateUserUseCase } from "../../application/user-cases/auth/CreateUserUseCase";
import { LoginUserUseCase } from "../../application/user-cases/auth/LoginUserUseCase";
// import { GetUserUseCase } from "../../application/user-cases/GetUserUseCase";
// import { UpdateUserUseCase }
// import { DeleteUserUseCase }
// import { GetAllUsersUseCase }

export class UserController {
  constructor(
    private createUserUseCase: CreateUserUseCase,
    private loginUserUseCase: LoginUserUseCase,
    // private getUserUseCase: GetUserUseCase,
    // private updateUserUseCase: UpdateUserUseCase,
    // private deleteUserUseCase: DeleteUserUseCase,
    // private getAllUsersUseCase: GetAllUsersUseCase,
  ) {}

  registerUser = async (req: Request, res: Response): Promise<void> => {
    const user = await this.createUserUseCase.execute(req.body);

    res.status(201).json({
      success: true,
      data: user,
    });
  };

  loginUser = async (req: Request, res: Response): Promise<void> => {
    const user = await this.loginUserUseCase.execute(req.body);

    res.status(201).json({
      success: true,
      data: user,
    });
  };

  //   getUser = async (req: Request, res: Response): Promise<void> => {
  //     const user = await this.getUserUseCase.execute(req.params.id as string);

  //     res.status(200).json({
  //       success: true,
  //       data: user,
  //     });
  //   };

  //   getAllUsers = async (req: Request, res: Response): Promise<void> => {
  //     const page = parseInt(req.query.page as string) || 1;
  //     const limit = parseInt(req.query.limit as string) || 10;

  //     const result = await this.getAllUsersUseCase.execute({ page, limit });

  //     res.status(200).json({
  //       success: true,
  //       data: result.data,
  //       pagination: result.pagination,
  //     });
  //   };

  //   updateUser = async (req: Request, res: Response): Promise<void> => {
  //     const user = await this.updateUserUseCase.execute(req.params.id, req.body);

  //     res.status(200).json({
  //       success: true,
  //       data: user,
  //     });
  //   };

  //   deleteUser = async (req: Request, res: Response): Promise<void> => {
  //     await this.deleteUserUseCase.execute(req.params.id);

  //     res.status(204).send();
  //   };
}

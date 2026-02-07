import { Router } from "express";
import { asyncHandler } from "../middleware/errorHandler";
import { validate } from "../validators/validationMiddleware";
import { UserController } from "../controller/UserController";
import {
  loginUserSchema,
  registerUserSchema,
  //   getUserByIdSchema,
} from "../validators/schemas/UserSchema";

export const createUserRoutes = (userController: UserController): Router => {
  const router = Router();

  router.post(
    "/register",
    validate(registerUserSchema),
    asyncHandler(userController.registerUser),
  );
  router.post(
    "/login",
    validate(loginUserSchema),
    asyncHandler(userController.loginUser),
  );

  return router;
};

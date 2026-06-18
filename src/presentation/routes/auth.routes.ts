import { Router } from "express";
import type { AuthController } from "../controllers/AuthController.js";
import { validateRequest } from "@shared/middleware/validateRequest.js";
import { registerUserDTO } from "@application/user-case/dtos/registerUser.dto.js";

export const authRoutes = (controller: AuthController) => {     
    const router = Router();
    router.post("/register", validateRequest(registerUserDTO), controller.register.bind(controller));
    router.post("/login", controller.login.bind(controller));

    return router;
}

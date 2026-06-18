import type { LoginUser } from "application/user-case/LoginUser.js";
import { RegisterUser } from "@application/user-case/RegisterUser.js";
import type { Request, Response } from "express";

export class AuthController {
    constructor(
        private registerUser: RegisterUser,
        private loginUser: LoginUser
    ) {}

    async register(req: Request, res: Response) {
        try {
            const { email, password, role } = req.body;
            const result = await this.registerUser.execute({ email, password, role });
            return res.status(201).json(result);
        } catch (error: any) {
            console.error("Error registering user:", error);
            return res.status(400).json({ error: error.message });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const result = await this.loginUser.execute({ email, password });
            return res.json(result);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    }
}
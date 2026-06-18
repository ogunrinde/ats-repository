import { User } from "@domain/entities/User.js";
import type { IUserRepository } from "@domain/repositories/IUserRepository.js"
import type { IHashPassword } from "@application/ports/IHashPassword.js"

export class RegisterUser {
    constructor(
        private userRepository: IUserRepository,
        private passwordService: IHashPassword
    ) {}

    async execute(input: {
        email: string;
        password: string;
        role: "RECRUITER" | "CANDIDATE";
    }) {
        console.log("hi there");
        const existingUser = await this.userRepository.findByEmail(input.email);
        if (existingUser) {
            throw new Error("Email already in use");
        }

        const hashedPassword = await this.passwordService.hash(input.password);
        const user = new User(
            null,
            input.email,
            hashedPassword,
            input.role
        );
        
        return await this.userRepository.create(user); 

    }
}
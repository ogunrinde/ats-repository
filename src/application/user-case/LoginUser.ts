import type { IUserRepository } from "@domain/repositories/IUserRepository.js";
import type { IJWt } from "@application/ports/IJWt.js";
import type { IHashPassword } from "@application/ports/IHashPassword.js";

export class LoginUser {
    constructor(
        private userRepository: IUserRepository,
        private passwordService: IHashPassword,
        private jwtService: IJWt
    ) {}

    async execute(input: { email: string; password: string }) {
        const user = await this.userRepository.findByEmail(input.email);
        if (!user) {
            throw new Error("Invalid email or password");
        }

        const isPasswordValid = await this.passwordService.compare(input.password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid email or password");
        }

        const token = this.jwtService.sign({ userId: user.id, role: user.role });
        return { email: user.email, role: user.role, token };
    }
}   
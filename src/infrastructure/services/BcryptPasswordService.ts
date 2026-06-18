import bcrypt from "bcrypt";
import type { IHashPassword } from "@application/ports/IHashPassword.js";

export class BcryptPasswordService implements IHashPassword {
    async hash(password: string): Promise<string> {
        const salt = await bcrypt.genSalt(10);
        return bcrypt.hash(password, salt);
    }

    async compare(password: string, hashedPassword: string): Promise<boolean> {
        return bcrypt.compare(password, hashedPassword);
    }
}


import { User } from "@domain/entities/User.js";
import type { IUserRepository } from "@domain/repositories/IUserRepository.js";
import { prisma } from "../database/prisma.js";

export class UserRepository implements IUserRepository {
    async findByEmail(email: string): Promise<User | null> {
        const user = await prisma.user.findUnique({ where: { email } });
        if( !user ) return null;

        return new User(user.id, user.email, user.password, user.role);
    }

    async create(user: User): Promise<User> {
        const newUser = await prisma.user.create({
            data: {
                email: user.email,
                password: user.password,
                role: user.role
            }
        });
        console.log(newUser)
        return new User(newUser.id, newUser.email, newUser.password, newUser.role);
    }
}
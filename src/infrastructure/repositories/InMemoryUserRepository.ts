import { User } from "@domain/entities/User.js";
import type { IUserRepository } from "@domain/repositories/IUserRepository.js";


export class InMemoryUserRepository implements IUserRepository {   
    private users: User[] = [];
    
    async findByEmail(email: string): Promise<User | null> {
        const user = this.users.find(user => user.email === email);
        return user || null;
    }
    async create(user: User): Promise<User> {
        return new User(this.users.length + 1, user.email, user.password, user.role);
    }
}
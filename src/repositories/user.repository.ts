import { User } from '../models/user.model';

export class UserRepository {
    private users: User[] = [];

    public async createUser(userData: User): Promise<User> {
        const newUser = { ...userData, id: this.generateId() };
        this.users.push(newUser);
        return newUser;
    }

    public async getUserById(userId: string): Promise<User | null> {
        return this.users.find(user => user.id === userId) || null;
    }

    public async updateUser(userId: string, userData: Partial<User>): Promise<User | null> {
        const userIndex = this.users.findIndex(user => user.id === userId);
        if (userIndex === -1) return null;

        this.users[userIndex] = { ...this.users[userIndex], ...userData };
        return this.users[userIndex];
    }

    public async deleteUser(userId: string): Promise<boolean> {
        const userIndex = this.users.findIndex(user => user.id === userId);
        if (userIndex === -1) return false;

        this.users.splice(userIndex, 1);
        return true;
    }

    private generateId(): string {
        return (Math.random() * 1000000).toString(36);
    }
}
import { UserRepository } from '../repositories/user.repository';
import { User } from '../models/user.model';

export class UserService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async createUser(userData: Partial<User>): Promise<User> {
        const user = await this.userRepository.create(userData);
        return user;
    }

    async getUserById(userId: string): Promise<User | null> {
        const user = await this.userRepository.findById(userId);
        return user;
    }

    async updateUser(userId: string, userData: Partial<User>): Promise<User | null> {
        const updatedUser = await this.userRepository.update(userId, userData);
        return updatedUser;
    }

    async deleteUser(userId: string): Promise<boolean> {
        const result = await this.userRepository.delete(userId);
        return result;
    }

    async getAllUsers(): Promise<User[]> {
        const users = await this.userRepository.findAll();
        return users;
    }
}
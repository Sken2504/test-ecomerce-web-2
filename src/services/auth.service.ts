import { UserRepository } from '../repositories/user.repository';
import { User } from '../models/user.model';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export class AuthService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async register(userData: User): Promise<User> {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        const newUser = { ...userData, password: hashedPassword };
        return this.userRepository.create(newUser);
    }

    async login(email: string, password: string): Promise<string> {
        const user = await this.userRepository.findByEmail(email);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new Error('Invalid credentials');
        }
        return this.generateToken(user);
    }

    private generateToken(user: User): string {
        return jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
            expiresIn: '1h',
        });
    }

    async getUserById(userId: string): Promise<User | null> {
        return this.userRepository.findById(userId);
    }
}
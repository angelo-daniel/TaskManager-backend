import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from './dto/login-user.dto';
import { access } from 'fs';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,

        private jwtService: JwtService,
    ) {}

    async register(createUserDto: CreateUserDto): Promise<User> {
        const { username, email, password } = createUserDto

        const existingUser = await this.usersRepository.findOne({
            where: [{ username }, { email }]
        });

        if(existingUser) {
            throw new ConflictException('Username or Email already exists');
        }

        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = this.usersRepository.create({
            username,
            email,
            password: hashedPassword,
        });

        return await this.usersRepository.save(user);
    }

    async login(loginUserDto: LoginUserDto) {
        const { username, password } = loginUserDto;

        const user = await this.usersRepository.findOne({ where: { username } });

        if(!user) {
            throw new UnauthorizedException('Invalid Credentials');
        }

        const isPasswordMatching = await bcrypt.compare(password, user.password);

        if(!isPasswordMatching) {
            throw new UnauthorizedException('Invalid Credentials');
        }

        const payload = { username: user.username, sub: user.id, role: user.role };

        return {
            access_token: this.jwtService.sign(payload),
            user: { username: user.username, role: user.role }
        }
    }
}



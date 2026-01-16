import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { userInfo } from 'os';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post('register')
    async register(@Body() createUserDto: CreateUserDto) {
        const user = await this.usersService.register(createUserDto);

        // delete user.password;
        return user;
    }

    @Post('login')
    async login(@Body() loginUserDto: LoginUserDto){
        return this.usersService.login(loginUserDto);
    }

}

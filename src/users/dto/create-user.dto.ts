import { IsString, IsEmail, MinLength, MaxLength } from 'class-validator';
 
export class CreateUserDto {
    @IsString()
    readonly username: string;

    @IsEmail()
    readonly email: string;

    @IsString()
    readonly password: string;

    @IsString()
    readonly role: string;
}
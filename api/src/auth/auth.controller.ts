import { Body, Controller, Get, HttpCode, Post, Patch } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CurrentUser } from './current-user.decorator.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { Public } from './public.decorator.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { hours, minutes, Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Public()
    @Throttle({ default: { limit: 5, ttl: hours(1) } })
    @Post('register')
    register(@Body() dto: RegisterDto) {
        return this.authService.register(dto);
    }

    @Public()
    @Throttle({ default: { limit: 5, ttl: minutes(1) } })
    @Post('login')
    @HttpCode(200)
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }

    @Get('me')
    me(@CurrentUser() userId: string) {
        return this.authService.me(userId);
    }

    @Patch('me')
    updateProfile(@CurrentUser() userId: string, @Body() dto: UpdateProfileDto) {
        return this.authService.updateProfile(userId, dto);
    }

    @Throttle({ default: { limit: 5, ttl: minutes(15) } })
    @Patch('password')
    changePassword(
    @CurrentUser() userId: string,
    @Body() dto: ChangePasswordDto,
    ) {
        return this.authService.changePassword(userId, dto);
    }
}
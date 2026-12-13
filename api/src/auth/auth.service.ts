import {
    BadRequestException,
    ConflictException,
    ForbiddenException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';

const BCRYPT_ROUNDS = 10;
const DUMMY_HASH = bcrypt.hashSync('senha-falsa-para-igualar-o-tempo', BCRYPT_ROUNDS);

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwt: JwtService,
    ) {}

    async register(dto: RegisterDto) {
        const existing = await this.prisma.user.findUnique({
            where: { email: dto.email },
            select: { id: true },
        });

        if (existing) {
            throw new ConflictException('E-mail já cadastrado');
        }

        const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

        try {
            return await this.prisma.user.create({
                data: {
                    name: dto.name,
                    email: dto.email,
                    passwordHash,
                    projects: {
                        create: {
                            name: 'Avulsas',
                            status: 'IN_PROGRESS',
                            isDefault: true,
                            stages: { create: { title: 'Geral', order: 1 } },
                        },
                    },
                },
                select: { id: true, name: true, email: true, createdAt: true },
            });
        } catch (error) {
            if ((error as { code?: string }).code === 'P2002') {
                throw new ConflictException('E-mail já cadastrado');
            }
            
            throw error;
        }
    }

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
            select: { id: true, name: true, email: true, passwordHash: true },
        });

        const hash = user?.passwordHash ?? DUMMY_HASH;
        const passwordOk = await bcrypt.compare(dto.password, hash);

        if (!user || !passwordOk) {
            throw new UnauthorizedException('E-mail ou senha incorretos');
        }

        const accessToken = await this.jwt.signAsync({ sub: user.id });

        return {
            accessToken,
            user: { id: user.id, name: user.name, email: user.email },
        };
    }

    async me(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, createdAt: true },
        });

        if (!user) {
            throw new UnauthorizedException('Sessão inválida');
        }

        return user;
    }

    async updateProfile(userId: string, dto: UpdateProfileDto) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { email: true, passwordHash: true },
        });

        if (!user) {
            throw new UnauthorizedException('Sessão inválida');
        }

        if (dto.email !== undefined) {
            await this.assertCurrentPassword(dto.currentPassword, user.passwordHash);

            if (dto.email !== user.email) {
                const taken = await this.prisma.user.findUnique({
                    where: { email: dto.email },
                    select: { id: true },
                });

                if (taken) {
                    throw new ConflictException('E-mail já cadastrado');
                }
            }
        }

        try {
            return await this.prisma.user.update({
                where: { id: userId },
                data: { name: dto.name, email: dto.email },
                select: { id: true, name: true, email: true, createdAt: true },
            });
        } catch (error) {
            if ((error as { code?: string }).code === 'P2002') {
                throw new ConflictException('E-mail já cadastrado');
            }

            throw error;
        }
    }

    async changePassword(userId: string, dto: ChangePasswordDto) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { passwordHash: true },
        });

        if (!user) {
            throw new UnauthorizedException('Sessão inválida');
        }

        await this.assertCurrentPassword(dto.currentPassword, user.passwordHash);

        if (dto.currentPassword === dto.newPassword) {
            throw new BadRequestException('A nova senha deve ser diferente da atual');
        }

        const passwordHash = await bcrypt.hash(dto.newPassword, BCRYPT_ROUNDS);
        const passwordChangedAt = new Date(Math.floor(Date.now() / 1000) * 1000);

        await this.prisma.user.update({
            where: { id: userId },
            data: { passwordHash, passwordChangedAt },
        });

        const accessToken = await this.jwt.signAsync({ sub: userId });

        return { accessToken };
    }

    private async assertCurrentPassword(
        password: string | undefined,
        hash: string,
    ) {
        const ok = password ? await bcrypt.compare(password, hash) : false;

        if (!ok) {
            throw new ForbiddenException('Senha atual incorreta');
        }
    }
}
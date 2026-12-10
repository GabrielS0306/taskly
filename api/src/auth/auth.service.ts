import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';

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
}
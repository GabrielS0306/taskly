import { ConflictException, Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';

const BCRYPT_ROUNDS = 10;

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService) {}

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
}
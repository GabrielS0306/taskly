import {
    Injectable,
    UnauthorizedException,
    type CanActivate,
    type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import { IS_PUBLIC_KEY } from './public.decorator.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private readonly jwt: JwtService,
        private readonly reflector: Reflector,
        private readonly prisma: PrismaService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        if (isPublic) {
            return true;
        }

        const request = context.switchToHttp().getRequest<{
            headers: { authorization?: string };
            user?: { id: string };
        }>();

        const [type, token] = request.headers.authorization?.split(' ') ?? [];

        if (type !== 'Bearer' || !token) {
            throw new UnauthorizedException('Token ausente');
        }

        let payload: { sub: string; iat: number };

        try {
            payload = await this.jwt.verifyAsync<{ sub: string; iat: number }>(
                token,
                { algorithms: ['HS256'] },
            );
        } catch {
            throw new UnauthorizedException('Token inválido ou expirado');
        }

        const user = await this.prisma.user.findUnique({
            where: { id: payload.sub },
            select: { passwordChangedAt: true },
        });

        if (!user) {
            throw new UnauthorizedException('Token inválido ou expirado');
        }

        if (
            user.passwordChangedAt &&
            payload.iat < Math.floor(user.passwordChangedAt.getTime() / 1000)
        ) {
            throw new UnauthorizedException('Token inválido ou expirado');
        }

        request.user = { id: payload.sub };
        
        return true;
    }
}
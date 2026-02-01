import { Injectable, NestMiddleware, UnauthorizedException } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import { UsersService } from "../users/users.service";

@Injectable()
export class AuthMiddleware implements NestMiddleware {
    constructor(private usersService: UsersService) {}

    use(req: Request, res: Response, next: NextFunction) {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            throw new UnauthorizedException("Authorization header is required");
        }

        const [bearer, token] = authHeader.split(" ");

        if (bearer !== "Bearer" || !token) {
            throw new UnauthorizedException("Invalid authorization header format");
        }

        const user = this.usersService.getByToken(token);

        if (!user) {
            throw new UnauthorizedException("Invalid token");
        }

        req.user = user;
        next();
    }
}

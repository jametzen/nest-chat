import { UnauthorizedException } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import { AuthMiddleware } from "./auth.middleware";
import { UsersService } from "../users/users.service";
import { User } from "../users/user";

describe("AuthMiddleware", () => {
    let middleware: AuthMiddleware;
    let usersService: UsersService;
    let mockRequest: Partial<Request>;
    let mockResponse: Partial<Response>;
    let mockNext: NextFunction;

    beforeEach(() => {
        usersService = {
            getByToken: jest.fn(),
        } as any;

        middleware = new AuthMiddleware(usersService);

        mockRequest = {
            headers: {},
            user: undefined,
        };

        mockResponse = {};
        mockNext = jest.fn();
    });

    it("should be defined", () => {
        expect(middleware).toBeDefined();
    });

    describe("use", () => {
        it("should authenticate with valid Bearer token", () => {
            const testUser = new User({
                id: "AAA-AAA",
                userName: "testuser",
                token: "valid-token",
            });

            mockRequest.headers = {
                authorization: "Bearer valid-token",
            };

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);

            middleware.use(mockRequest as Request, mockResponse as Response, mockNext);

            expect(usersService.getByToken).toHaveBeenCalledWith("valid-token");
            expect(mockRequest.user).toBe(testUser);
            expect(mockNext).toHaveBeenCalled();
        });

        it("should throw UnauthorizedException when Authorization header is missing", () => {
            mockRequest.headers = {};

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow(UnauthorizedException);

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow("Authorization header is required");
        });

        it("should throw UnauthorizedException when Bearer prefix is missing", () => {
            mockRequest.headers = {
                authorization: "token-only",
            };

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow(UnauthorizedException);

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow("Invalid authorization header format");
        });

        it("should throw UnauthorizedException when token is missing", () => {
            mockRequest.headers = {
                authorization: "Bearer ",
            };

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow(UnauthorizedException);

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow("Invalid authorization header format");
        });

        it("should throw UnauthorizedException when token is invalid", () => {
            mockRequest.headers = {
                authorization: "Bearer invalid-token",
            };

            jest.spyOn(usersService, "getByToken").mockReturnValue(null);

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow(UnauthorizedException);

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow("Invalid token");
        });

        it("should attach user to request object on success", () => {
            const testUser = new User({
                id: "BBB-BBB",
                userName: "anotheruser",
                token: "another-token",
            });

            mockRequest.headers = {
                authorization: "Bearer another-token",
            };

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);

            middleware.use(mockRequest as Request, mockResponse as Response, mockNext);

            expect(mockRequest.user).toBeDefined();
            expect(mockRequest.user).toBe(testUser);
        });

        it("should call next() on successful authentication", () => {
            const testUser = new User({
                id: "CCC-CCC",
                userName: "user3",
                token: "token3",
            });

            mockRequest.headers = {
                authorization: "Bearer token3",
            };

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);

            middleware.use(mockRequest as Request, mockResponse as Response, mockNext);

            expect(mockNext).toHaveBeenCalledTimes(1);
        });

        it("should not call next() when authentication fails", () => {
            mockRequest.headers = {};

            expect(() => {
                middleware.use(mockRequest as Request, mockResponse as Response, mockNext);
            }).toThrow();

            expect(mockNext).not.toHaveBeenCalled();
        });
    });
});

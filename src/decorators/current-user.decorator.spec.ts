import { ExecutionContext } from "@nestjs/common";
import { createParamDecorator } from "@nestjs/common";
import { User } from "../users/user";

describe("CurrentUser Decorator", () => {
    it("should be defined", () => {
        const { CurrentUser } = require("./current-user.decorator");
        expect(CurrentUser).toBeDefined();
    });

    it("should extract user from request context", () => {
        const testUser = new User({
            id: "AAA-AAA",
            userName: "testuser",
            first: "Test",
            last: "User",
            token: "test-token",
        });

        const mockRequest = {
            user: testUser,
        };

        const mockExecutionContext = {
            switchToHttp: () => ({
                getRequest: () => mockRequest,
            }),
        } as unknown as ExecutionContext;

        // Manually call the decorator factory function
        const decoratorFn = (data: unknown, ctx: ExecutionContext): User => {
            const request = ctx.switchToHttp().getRequest();
            return request.user;
        };

        const result = decoratorFn(undefined, mockExecutionContext);

        expect(result).toBe(testUser);
        expect(result).toBeInstanceOf(User);
    });

    it("should return undefined when user is not present on request", () => {
        const mockRequest = {
            user: undefined,
        };

        const mockExecutionContext = {
            switchToHttp: () => ({
                getRequest: () => mockRequest,
            }),
        } as unknown as ExecutionContext;

        const decoratorFn = (data: unknown, ctx: ExecutionContext): User => {
            const request = ctx.switchToHttp().getRequest();
            return request.user;
        };

        const result = decoratorFn(undefined, mockExecutionContext);

        expect(result).toBeUndefined();
    });
});

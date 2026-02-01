import { User } from "../../users/user";

export const TEST_USER_1 = {
    id: "AAA-AAA",
    userName: "jametzen",
    first: "Jeremiah",
    last: "Metzen",
    token: "Abc123xyz!#454",
};

export const TEST_USER_2 = {
    id: "BBB-BBB",
    userName: "testuser",
    first: "Test",
    last: "User",
    token: "TestToken123",
};

export function createTestUser(overrides: Partial<User> = {}): User {
    return new User(structuredClone({ ...TEST_USER_1, ...overrides }));
}

export function getTestUsers(): Record<string, any> {
    return structuredClone({
        "AAA-AAA": TEST_USER_1,
        "BBB-BBB": TEST_USER_2,
    });
}

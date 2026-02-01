export const TEST_MESSAGE_1 = {
    id: "111-111",
    ts: 1767250800,
    fromUserId: "AAA-AAA",
    toChannelId: "ABC-123",
    contents: "Happy New Year!",
};

export const TEST_MESSAGE_2 = {
    id: "222-222",
    ts: 1767251000,
    fromUserId: "BBB-BBB",
    toChannelId: "ABC-123",
    contents: "Test message",
};

export const TEST_MESSAGE_3 = {
    id: "333-333",
    ts: 1767251200,
    fromUserId: "AAA-AAA",
    toChannelId: "XYZ-789",
    contents: "Another message",
};

export function getTestMessages(): Record<string, any> {
    return structuredClone({
        messages: {
            "ts-1767250800-111-111": TEST_MESSAGE_1,
            "ts-1767251000-222-222": TEST_MESSAGE_2,
            "ts-1767251200-333-333": TEST_MESSAGE_3,
        },
    });
}

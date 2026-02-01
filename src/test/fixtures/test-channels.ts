export const TEST_CHANNEL_1 = {
    name: "Jeremiah's lily pad",
    type: "Channel",
    createdOn: "2026-01-01",
    currentSubject: "Test test",
    members: ["AAA-AAA"],
    recentMessages: ["111-111"],
};

export const TEST_CHANNEL_2 = {
    name: "Test Channel",
    type: "Channel",
    createdOn: "2026-01-15",
    currentSubject: "Testing",
    members: ["AAA-AAA", "BBB-BBB"],
    recentMessages: [],
};

export function getTestChannels(): Record<string, any> {
    return structuredClone({
        "ABC-123": TEST_CHANNEL_1,
        "XYZ-789": TEST_CHANNEL_2,
    });
}

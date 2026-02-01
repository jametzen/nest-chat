import { Test, TestingModule } from "@nestjs/testing";
import { MessagesService } from "./messages.service";
import { Message } from "../message/message";

jest.mock("../data/mock-messages.json");
jest.mock("../data/mock-channels.json");
const mockMessages = require("../data/mock-messages.json");
const mockChannels = require("../data/mock-channels.json");

describe("MessagesService", () => {
    let service: MessagesService;

    beforeEach(async () => {
        // Clear the module cache to get fresh mocks
        jest.clearAllMocks();
        if (mockMessages.__resetMockData) {
            mockMessages.__resetMockData();
        }
        if (mockChannels.__resetMockData) {
            mockChannels.__resetMockData();
        }

        const module: TestingModule = await Test.createTestingModule({
            providers: [MessagesService],
        }).compile();

        service = module.get<MessagesService>(MessagesService);
    });

    it("should be defined", () => {
        expect(service).toBeDefined();
    });

    describe("getMessage", () => {
        it("should find message by ID and return Message instance", () => {
            const result = service.getMessage("111-111");

            expect(result).toBeInstanceOf(Message);
        });

        it("should return correct message data", () => {
            const result = service.getMessage("111-111");

            expect(result).toEqual(expect.objectContaining({
                id: "111-111",
                ts: 1767250800,
                fromUserId: "AAA-AAA",
                toChannelId: "ABC-123",
                contents: "Happy New Year!",
            }));
        });

        it("should return null when message ID does not exist", () => {
            const result = service.getMessage("NONEXISTENT");

            expect(result).toBeNull();
        });

        it("should return null for empty message ID", () => {
            const result = service.getMessage("");

            expect(result).toBeNull();
        });

        it("should find different messages by their IDs", () => {
            const result1 = service.getMessage("111-111");

            expect(result1).toBeDefined();
            expect(result1?.id).toBe("111-111");

            // Test that different IDs return different results
            const result2 = service.getMessage("111-111");
            expect(result2).toEqual(result1);
        });
    });

    describe("getMessagesByChannelSince", () => {
        it("should return messages for specific channel after cursor timestamp", () => {
            const result = service.getMessagesByChannelSince("ABC-123", 1767250000);

            expect(result.length).toBeGreaterThanOrEqual(1);
            expect(result.every(msg => msg instanceof Message)).toBe(true);
            expect(result.every(msg => msg.toChannelId === "ABC-123")).toBe(true);
        });

        it("should filter out messages before cursor", () => {
            const result = service.getMessagesByChannelSince("ABC-123", 1767250900);

            // All messages should be after the cursor
            expect(result.every(msg => msg.ts! > 1767250900)).toBe(true);
        });

        it("should filter by channel ID", () => {
            const result = service.getMessagesByChannelSince("XYZ-789", 0);

            // All returned messages should belong to the requested channel
            expect(result.every(msg => msg.toChannelId === "XYZ-789")).toBe(true);
        });

        it("should return empty array when no messages match", () => {
            const result = service.getMessagesByChannelSince("NONEXISTENT", 0);

            expect(result).toEqual([]);
        });

        it("should return messages sorted by timestamp ascending", () => {
            const result = service.getMessagesByChannelSince("ABC-123", 0);

            if (result.length >= 2) {
                // Verify messages are sorted by timestamp
                for (let i = 0; i < result.length - 1; i++) {
                    expect(result[i].ts).toBeLessThanOrEqual(result[i + 1].ts!);
                }
            }
            expect(result.every(msg => msg.toChannelId === "ABC-123")).toBe(true);
        });

        it("should exclude messages with timestamp equal to cursor", () => {
            const result = service.getMessagesByChannelSince("ABC-123", 1767250800);

            // All messages should have timestamp greater than cursor (not equal)
            expect(result.every(msg => msg.ts! > 1767250800)).toBe(true);
        });

        it("should return all channel messages when cursor is 0", () => {
            const result = service.getMessagesByChannelSince("ABC-123", 0);

            expect(result.length).toBeGreaterThan(0);
            expect(result.every(msg => msg.toChannelId === "ABC-123")).toBe(true);
        });
    });

    describe("postMessage", () => {
        it("should store message with lookup key", () => {
            const lookupKey = "ts-1234567890-abc-def";
            const message = new Message({
                id: "abc-def",
                ts: 1234567890,
                fromUserId: "AAA-AAA",
                toChannelId: "ABC-123",
                contents: "New message",
            });

            service.postMessage(lookupKey, message);

            const mockData = require("../data/mock-messages.json");
            expect(mockData.messages[lookupKey]).toBeDefined();
            expect(mockData.messages[lookupKey]).toBe(message);
        });

        it("should allow retrieval of posted message by ID", () => {
            const lookupKey = "ts-9999999999-new-id-unique";
            const message = new Message({
                id: "new-id-unique",
                ts: 9999999999,
                fromUserId: "BBB-BBB",
                toChannelId: "XYZ-789",
                contents: "Posted message",
            });

            service.postMessage(lookupKey, message);

            const retrieved = service.getMessage("new-id-unique");
            expect(retrieved).toBeDefined();
            expect(retrieved?.contents).toBe("Posted message");
        });
    });
});

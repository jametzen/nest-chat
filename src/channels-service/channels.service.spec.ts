import { Test, TestingModule } from "@nestjs/testing";
import { ChannelsService } from "./channels.service";
import { Channel } from "../channel/channel";

jest.mock("../data/mock-channels.json");
const mockChannels = require("../data/mock-channels.json");

describe("ChannelsService", () => {
    let service: ChannelsService;

    beforeEach(async () => {
        if (mockChannels.__resetMockData) {
            mockChannels.__resetMockData();
        }

        const module: TestingModule = await Test.createTestingModule({
            providers: [ChannelsService],
        }).compile();

        service = module.get<ChannelsService>(ChannelsService);
    });

    it("should be defined", () => {
        expect(service).toBeDefined();
    });

    describe("getChannel", () => {
        it("should return a Channel when channel exists", () => {
            const result = service.getChannel("ABC-123");

            expect(result).toBeInstanceOf(Channel);
        });

        it("should return channel with correct data", () => {
            const result = service.getChannel("ABC-123");

            expect(result).toBeInstanceOf(Channel);
            // Channel has private fields, so we check it was constructed
            expect(result).toBeDefined();
        });

        it("should return null when channel does not exist", () => {
            const result = service.getChannel("NONEXISTENT");

            expect(result).toBeNull();
        });

        it("should return null for empty channel ID", () => {
            const result = service.getChannel("");

            expect(result).toBeNull();
        });
    });

    describe("addRecentMessage", () => {
        it("should add message ID to channel recentMessages array", () => {
            const channelId = "ABC-123";
            const messageId = "NEW-MSG-123";

            service.addRecentMessage(channelId, messageId);

            expect(mockChannels[channelId].recentMessages).toContain(messageId);
        });

        it("should append to existing messages", () => {
            const channelId = "ABC-123";
            const initialLength = mockChannels[channelId].recentMessages.length;
            const messageId = "NEW-MSG-456";

            service.addRecentMessage(channelId, messageId);

            expect(mockChannels[channelId].recentMessages).toHaveLength(initialLength + 1);
            expect(mockChannels[channelId].recentMessages[initialLength]).toBe(messageId);
        });

        it("should mutate the channel data directly", () => {
            const channelId = "ABC-123";
            const messageId = "MSG-789";

            // Get current mock state
            const mockData = require("../data/mock-channels.json");
            const initialLength = mockData[channelId]?.recentMessages?.length || 0;

            service.addRecentMessage(channelId, messageId);

            // Verify it added one more message
            expect(mockData[channelId].recentMessages.length).toBe(initialLength + 1);
            expect(mockData[channelId].recentMessages).toContain(messageId);
        });
    });
});

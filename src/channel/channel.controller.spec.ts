import { Test, TestingModule } from "@nestjs/testing";
import { ChannelController } from "./channel.controller";
import { ChannelsService } from "../channels-service/channels.service";
import { UsersService } from "../users/users.service";
import { MessagesService } from "../messages-service/messages.service";
import { Channel } from "./channel";
import { User } from "../users/user";
import { Message } from "../message/message";
import {
    NotFoundException,
    UnauthorizedException,
    InternalServerErrorException,
} from "@nestjs/common";

jest.mock("uuid", () => ({
    v7: jest.fn(() => "mock-uuid-123"),
}));

describe("ChannelController", () => {
    let controller: ChannelController;
    let channelsService: ChannelsService;
    let usersService: UsersService;
    let messagesService: MessagesService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [ChannelController],
            providers: [
                {
                    provide: ChannelsService,
                    useValue: {
                        getChannel: jest.fn(),
                        addRecentMessage: jest.fn(),
                    },
                },
                {
                    provide: UsersService,
                    useValue: {
                        getByToken: jest.fn(),
                    },
                },
                {
                    provide: MessagesService,
                    useValue: {
                        postMessage: jest.fn(),
                        getMessagesByChannelSince: jest.fn(),
                    },
                },
            ],
        }).compile();

        controller = module.get<ChannelController>(ChannelController);
        channelsService = module.get<ChannelsService>(ChannelsService);
        usersService = module.get<UsersService>(UsersService);
        messagesService = module.get<MessagesService>(MessagesService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it("should be defined", () => {
        expect(controller).toBeDefined();
    });

    describe("getChannel", () => {
        it("should return a Channel when it exists", () => {
            const testChannel = new Channel({
                name: "Test Channel",
                type: "Channel",
            });

            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);

            const result = controller.getChannel("ABC-123");

            expect(result).toBe(testChannel);
            expect(channelsService.getChannel).toHaveBeenCalledWith("ABC-123");
        });

        it("should throw NotFoundException when channel does not exist", () => {
            jest.spyOn(channelsService, "getChannel").mockReturnValue(null);

            expect(() => {
                controller.getChannel("NONEXISTENT");
            }).toThrow(NotFoundException);

            expect(() => {
                controller.getChannel("NONEXISTENT");
            }).toThrow("Unable to locate the requested channel");
        });
    });

    describe("postMessage", () => {
        let mockRequest: any;
        let dateNowSpy: jest.SpyInstance;

        beforeEach(() => {
            mockRequest = {
                headers: {
                    authorization: "Bearer test-token-123",
                },
            };

            dateNowSpy = jest.spyOn(Date, "now").mockReturnValue(1234567890);
        });

        afterEach(() => {
            dateNowSpy.mockRestore();
        });

        it("should return id and created timestamp on success", () => {
            const testUser = new User({
                id: "AAA-AAA",
                userName: "testuser",
                token: "test-token-123",
            });

            const testChannel = new Channel({
                name: "Test Channel",
            });

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);
            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest.spyOn(messagesService, "postMessage").mockReturnValue(undefined);
            jest.spyOn(channelsService, "addRecentMessage").mockReturnValue(undefined);

            const result = controller.postMessage(mockRequest, "ABC-123", {
                contents: "Test message",
            });

            expect(result).toEqual({
                id: "mock-uuid-123",
                created: 1234567890,
            });
        });

        it("should throw UnauthorizedException when token is invalid", () => {
            jest.spyOn(usersService, "getByToken").mockReturnValue(null);

            expect(() => {
                controller.postMessage(mockRequest, "ABC-123", {
                    contents: "Test message",
                });
            }).toThrow(UnauthorizedException);
        });

        it("should throw NotFoundException when channel not found", () => {
            const testUser = new User({
                id: "AAA-AAA",
                userName: "testuser",
            });

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);
            jest.spyOn(channelsService, "getChannel").mockReturnValue(null);

            expect(() => {
                controller.postMessage(mockRequest, "NONEXISTENT", {
                    contents: "Test message",
                });
            }).toThrow(NotFoundException);

            expect(() => {
                controller.postMessage(mockRequest, "NONEXISTENT", {
                    contents: "Test message",
                });
            }).toThrow("Unable to locate the requested channel");
        });

        it("should throw InternalServerErrorException on service error", () => {
            const testUser = new User({ id: "AAA-AAA" });
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);
            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest.spyOn(messagesService, "postMessage").mockImplementation(() => {
                throw new Error("Database error");
            });

            expect(() => {
                controller.postMessage(mockRequest, "ABC-123", {
                    contents: "Test message",
                });
            }).toThrow(InternalServerErrorException);

            expect(() => {
                controller.postMessage(mockRequest, "ABC-123", {
                    contents: "Test message",
                });
            }).toThrow("An error occurred while posting your message");
        });

        it("should call messagesService.postMessage with correct parameters", () => {
            const testUser = new User({ id: "AAA-AAA" });
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);
            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest.spyOn(messagesService, "postMessage").mockReturnValue(undefined);
            jest.spyOn(channelsService, "addRecentMessage").mockReturnValue(undefined);

            controller.postMessage(mockRequest, "ABC-123", {
                contents: "Test message",
            });

            expect(messagesService.postMessage).toHaveBeenCalledWith(
                "ts-1234567890-mock-uuid-123",
                expect.objectContaining({
                    id: "mock-uuid-123",
                    ts: 1234567890,
                    fromUserId: "AAA-AAA",
                    toChannelId: "ABC-123",
                    contents: "Test message",
                }),
            );
        });

        it("should call channelsService.addRecentMessage with correct parameters", () => {
            const testUser = new User({ id: "AAA-AAA" });
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);
            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest.spyOn(messagesService, "postMessage").mockReturnValue(undefined);
            jest.spyOn(channelsService, "addRecentMessage").mockReturnValue(undefined);

            controller.postMessage(mockRequest, "ABC-123", {
                contents: "Test message",
            });

            expect(channelsService.addRecentMessage).toHaveBeenCalledWith(
                "ABC-123",
                "mock-uuid-123",
            );
        });

        it("should generate UUID and timestamp correctly", () => {
            const testUser = new User({ id: "AAA-AAA" });
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);
            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest.spyOn(messagesService, "postMessage").mockReturnValue(undefined);
            jest.spyOn(channelsService, "addRecentMessage").mockReturnValue(undefined);

            const result = controller.postMessage(mockRequest, "ABC-123", {
                contents: "Test message",
            });

            expect(result.id).toBe("mock-uuid-123");
            expect(result.created).toBe(1234567890);
            expect(Date.now).toHaveBeenCalled();
        });

        it("should extract token from authorization header correctly", () => {
            const testUser = new User({ id: "AAA-AAA" });
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(usersService, "getByToken").mockReturnValue(testUser);
            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest.spyOn(messagesService, "postMessage").mockReturnValue(undefined);
            jest.spyOn(channelsService, "addRecentMessage").mockReturnValue(undefined);

            controller.postMessage(mockRequest, "ABC-123", {
                contents: "Test message",
            });

            expect(usersService.getByToken).toHaveBeenCalledWith("test-token-123");
        });
    });

    describe("pollMessages", () => {
        it("should return messages and cursor structure", () => {
            const testChannel = new Channel({ name: "Test" });
            const testMessages = [
                new Message({
                    id: "111-111",
                    ts: 1000,
                    contents: "Message 1",
                }),
                new Message({
                    id: "222-222",
                    ts: 2000,
                    contents: "Message 2",
                }),
            ];

            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest
                .spyOn(messagesService, "getMessagesByChannelSince")
                .mockReturnValue(testMessages);

            const result = controller.pollMessages("ABC-123", "500");

            expect(result).toEqual({
                messages: testMessages,
                cursor: 2000,
            });
        });

        it("should throw NotFoundException when channel not found", () => {
            jest.spyOn(channelsService, "getChannel").mockReturnValue(null);

            expect(() => {
                controller.pollMessages("NONEXISTENT");
            }).toThrow(NotFoundException);

            expect(() => {
                controller.pollMessages("NONEXISTENT");
            }).toThrow("Unable to locate the requested channel");
        });

        it("should parse cursor parameter correctly", () => {
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest
                .spyOn(messagesService, "getMessagesByChannelSince")
                .mockReturnValue([]);

            controller.pollMessages("ABC-123", "12345");

            expect(messagesService.getMessagesByChannelSince).toHaveBeenCalledWith(
                "ABC-123",
                12345,
            );
        });

        it("should default cursor to 0 when not provided", () => {
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest
                .spyOn(messagesService, "getMessagesByChannelSince")
                .mockReturnValue([]);

            controller.pollMessages("ABC-123");

            expect(messagesService.getMessagesByChannelSince).toHaveBeenCalledWith(
                "ABC-123",
                0,
            );
        });

        it("should return new cursor as timestamp of last message", () => {
            const testChannel = new Channel({ name: "Test" });
            const testMessages = [
                new Message({ id: "111", ts: 1000 }),
                new Message({ id: "222", ts: 2000 }),
                new Message({ id: "333", ts: 3000 }),
            ];

            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest
                .spyOn(messagesService, "getMessagesByChannelSince")
                .mockReturnValue(testMessages);

            const result = controller.pollMessages("ABC-123", "0");

            expect(result.cursor).toBe(3000);
        });

        it("should return cursor value unchanged when no messages returned", () => {
            const testChannel = new Channel({ name: "Test" });

            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest
                .spyOn(messagesService, "getMessagesByChannelSince")
                .mockReturnValue([]);

            const result = controller.pollMessages("ABC-123", "5000");

            expect(result.cursor).toBe(5000);
        });

        it("should handle empty cursor and return messages", () => {
            const testChannel = new Channel({ name: "Test" });
            const testMessages = [new Message({ id: "111", ts: 1000 })];

            jest.spyOn(channelsService, "getChannel").mockReturnValue(testChannel);
            jest
                .spyOn(messagesService, "getMessagesByChannelSince")
                .mockReturnValue(testMessages);

            const result = controller.pollMessages("ABC-123");

            expect(result.messages).toEqual(testMessages);
            expect(result.cursor).toBe(1000);
        });
    });
});

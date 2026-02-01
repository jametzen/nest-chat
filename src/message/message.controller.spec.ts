import { Test, TestingModule } from '@nestjs/testing';
import { MessageController } from './message.controller';
import { MessagesService } from '../messages-service/messages.service';
import { Message } from './message';
import { User } from '../users/user';
import { NotFoundException } from '@nestjs/common';

describe('MessageController', () => {
  let controller: MessageController;
  let messagesService: MessagesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MessageController],
      providers: [
        {
          provide: MessagesService,
          useValue: {
            getMessage: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<MessageController>(MessageController);
    messagesService = module.get<MessagesService>(MessagesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getMessage', () => {
    it('should return a Message when found', () => {
      const testMessage = new Message({
        id: '111-111',
        ts: 1767250800,
        fromUserId: 'AAA-AAA',
        toChannelId: 'ABC-123',
        contents: 'Test message',
      });

      const testUser = new User({ id: 'AAA-AAA', userName: 'testuser' });

      jest.spyOn(messagesService, 'getMessage').mockReturnValue(testMessage);

      const result = controller.getMessage('111-111', testUser);

      expect(result).toBe(testMessage);
      expect(messagesService.getMessage).toHaveBeenCalledWith('111-111');
    });

    it('should throw NotFoundException when message not found', () => {
      const testUser = new User({ id: 'AAA-AAA', userName: 'testuser' });

      jest.spyOn(messagesService, 'getMessage').mockReturnValue(null);

      expect(() => {
        controller.getMessage('NONEXISTENT', testUser);
      }).toThrow(NotFoundException);

      expect(() => {
        controller.getMessage('NONEXISTENT', testUser);
      }).toThrow('Unable to locate the requested message');
    });

    it('should use CurrentUser decorator and accept user parameter', () => {
      const testMessage = new Message({
        id: '222-222',
        contents: 'Another message',
      });

      const testUser = new User({
        id: 'BBB-BBB',
        userName: 'anotheruser',
        token: 'test-token',
      });

      jest.spyOn(messagesService, 'getMessage').mockReturnValue(testMessage);

      const result = controller.getMessage('222-222', testUser);

      expect(result).toBeDefined();
      expect(result.id).toBe('222-222');
    });
  });
});

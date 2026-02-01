import {
    Body,
    Controller,
    Get,
    InternalServerErrorException,
    NotFoundException,
    Param,
    Post,
    Put,
    Query,
    Req,
    UnauthorizedException
} from '@nestjs/common';
import {ChannelsService} from "../channels-service/channels.service";
import {Channel} from "./channel";
import channelData from "../data/mock-channels.json";
import messageData from "../data/mock-messages.json";
import userData from "../data/mock-users.json";
import {Message} from "../message/message";
import {v7 as uuidv7} from 'uuid';
import {UsersService} from "../users/users.service";
import {MessagesService} from "../messages-service/messages.service";
import {MessageValidationPipe} from "../message/message-validation.pipe";

// Not placing the ID param at the top of the controller to leave room for things like creating a channel.
@Controller('channel')
export class ChannelController {
    constructor(private channelsService: ChannelsService, private usersService: UsersService, private messagesService: MessagesService){}

    @Get(":id")
    getChannel(@Param("id") id: string): Channel{
        const channel = this.channelsService.getChannel(id);

        if(!channel){
            throw new NotFoundException("Unable to locate the requested channel");
        }

        return channel;
    }

    @Put(":id")
    postMessage(@Req() request: Request, @Param("id") channelId: string, @Body(new MessageValidationPipe()) incomingMessage: Message): {id: string, created: number}{
        const ts = Date.now();
        const id = uuidv7();
        const key = `ts-${ts}-${id}`;
        const token = request.headers["authorization"].replace("Bearer", "").trim();

        const user = this.usersService.getByToken(token);
        if(!user){
            throw new UnauthorizedException();
        }

        const channel = this.channelsService.getChannel(channelId);
        if(!channel){
            throw new NotFoundException("Unable to locate the requested channel");
        }

        const message = new Message({
            id,
            ts,
            fromUserId: user!.id,
            toChannelId: channelId,
            contents: incomingMessage.contents
        });

        // TODO: Save this next to/over mock data?
        // channelData[channelId].recentMessages.push(id);
        // messageData.messages[key] = message;
        try{
            this.messagesService.postMessage(key, message);
            this.channelsService.addRecentMessage(channelId, id);
        }
        catch(e: any){
            throw new InternalServerErrorException("An error occurred while posting your message");
        }

        return {"id": id, "created": ts};
    }

    @Get(":id/messages")
    pollMessages(@Param("id") channelId: string, @Query("cursor") cursor?: string): {messages: Message[], cursor?: number}{
        const channel = this.channelsService.getChannel(channelId);
        if(!channel){
            throw new NotFoundException("Unable to locate the requested channel");
        }

        const cursorValue = cursor ? parseInt(cursor, 10) : 0;
        const messages = this.messagesService.getMessagesByChannelSince(channelId, cursorValue);

        const newCursor = messages.length > 0 ? messages[messages.length - 1]['ts'] : cursorValue;

        return {
            messages,
            cursor: newCursor
        };
    }
}

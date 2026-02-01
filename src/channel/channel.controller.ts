import {Body, Controller, Get, NotFoundException, Param, Post, Put, Req} from '@nestjs/common';
import {ChannelsService} from "../channels-service/channels.service";
import {Channel} from "./channel";
import channelData from "../data/mock-channels.json";
import messageData from "../data/mock-messages.json";
import userData from "../data/mock-users.json";
import {Message} from "../message/message";
import {v7 as uuidv7} from 'uuid';

// Not placing the ID param at the top of the controller to leave room for things like creating a channel.
@Controller('channel')
export class ChannelController {
    constructor(private channelsService: ChannelsService){}

    @Get(":id")
    getChannel(@Param("id") id: string): Channel{
        const channel = this.channelsService.getChannel(id);

        if(!channel){
            throw new NotFoundException("Unable to locate the requested channel");
        }

        return channel;
    }

    // TODO: Validation pipe? Types for the incoming message format
    @Put(":id")
    postMessage(@Req() request: Request, @Param("id") channelId: string, @Body()incomingMessage: any/* Partial<Message> */): string{
        const ts = Date.now();
        const id = uuidv7();
        const key = `ts-${ts}-${id}`;
        const token = request.headers["authorization"].replace("Bearer", "").trim();
        console.debug(`Token: ${token}`);
        const user = Object.values(userData).find((usr) => usr.token === token);

        const message = new Message({
            id,
            ts,
            fromUserId: user!.id,
            toChannelId: channelId,
            contents: incomingMessage.contents
        });

        // TODO: Save this next to/over mock data?
        channelData[channelId].recentMessages.push(id);
        messageData.messages[key] = message;

        return id;
    }
}

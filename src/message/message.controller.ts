import {Controller, Get, NotFoundException, Param} from '@nestjs/common';
import {ChannelsService} from "../channels-service/channels.service";
import {Channel} from "../channel/channel";
import {MessagesService} from "../messages-service/messages.service";
import {Message} from "./message";

@Controller('message')
export class MessageController {
    constructor(private messagesService: MessagesService){}

    @Get(":id")
    getMessage(@Param("id") id: string): Message{
        const message = this.messagesService.getMessage(id);

        if(!message){
            throw new NotFoundException("Unable to locate the requested message");
        }

        return message;
    }
}

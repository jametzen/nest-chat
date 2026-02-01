import {Controller, Get, Param} from '@nestjs/common';
import {ChannelsService} from "../channels-service/channels.service";
import {Channel} from "../channel/channel";

@Controller('message')
export class MessageController {
    constructor(){}

    @Get(":id")
    getChannel(@Param(":id") id: string): void{

    }
}

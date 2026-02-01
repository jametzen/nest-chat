import {Controller, Get, NotFoundException, Param} from '@nestjs/common';
import {ChannelsService} from "../channels-service/channels.service";
import {Channel} from "./channel";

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
}

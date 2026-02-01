import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { ChannelController } from './channel/channel.controller';
import { MessageController } from './message/message.controller';
import { ChannelsService } from './channels-service/channels.service';
import { MessagesService } from './messages-service/messages.service';
import { UsersService } from './users/users.service';

@Module({
    imports: [],
    controllers: [AppController, ChannelController, MessageController],
    providers: [AppService, ChannelsService, MessagesService, UsersService],
})
export class AppModule {}

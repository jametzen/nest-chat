import { Injectable } from "@nestjs/common";
import channelData from "../data/mock-channels.json";
import {Channel} from "../channel/channel";
import {ChannelProvider} from "../data/channel-port"

// For the moment, this should provide service for all channel (singular and plural) functionality.
// TODO: Determine how to track things like channel members and channel messages.
@Injectable()
export class ChannelsService implements ChannelProvider{
    public getChannel(id: string): Channel|null{
        if(!channelData[id]){
            return null;
        }

        return new Channel(channelData[id]);
    }

    public addRecentMessage(channelId, messageId){
        channelData[channelId].recentMessages.push(messageId);
    }
}

import { Injectable } from '@nestjs/common';
import {MessageProvider} from "../data/message-port";
import {Message} from "../message/message";
import messageData from "../data/mock-messages.json";
import channelData from "../data/mock-channels.json";
import {Channel} from "../channel/channel";

@Injectable()
export class MessagesService implements MessageProvider{
    // JSON format is going to require some persistent string sanitization...
    public getMessage(id: string): Message|null{
        const foundMessage = Object.values(messageData.messages).find((msg) => msg.id === id);

        if(!foundMessage){
            return null;
        }

        const message = new Message(foundMessage);

        return message;
    }

    public postMessage(lookupKey: string, message: Message){
        // channelData[channel!.id].recentMessages.push(message!.id);
        messageData.messages[lookupKey] = message;
    }

    public getMessagesByChannelSince(channelId: string, cursor: number): Message[]{
        const messages = Object.values(messageData.messages)
            .filter((msg) => msg.toChannelId === channelId && msg.ts > cursor)
            .sort((a, b) => a.ts - b.ts)
            .map((msg) => new Message(msg));

        return messages;
    }
}

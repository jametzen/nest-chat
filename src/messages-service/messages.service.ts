import { Injectable } from '@nestjs/common';
import {MessageProvider} from "../data/message-port";
import {Message} from "../message/message";
import messageData from "../data/mock-messages.json";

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
}

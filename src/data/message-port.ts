import {Message} from "../message/message";

export interface MessageProvider{
    getMessage(id: string): Message|null;
}
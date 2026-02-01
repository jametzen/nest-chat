import {IsInt, IsOptional, IsPositive, IsString, IsUUID, MaxLength} from "class-validator";

export class Message{
    // TODO: Provide encapsulation with getters/setters/etc.
    @IsOptional()
    @IsString({message: "Your message ID must be a string"})
    public id?: string;
    @IsOptional()
    @IsInt({message: "Your message timestamp must be a positive number"})
    @IsPositive({message: "Your message timestamp must be a positive number"})
    public ts?: number;
    @IsOptional()
    @IsUUID("7", {message: "The sending user ID must be in UUID format"})
    public fromUserId?: string;
    @IsUUID("7", {message: "The destination channel ID must be in UUID format"})
    @IsOptional()
    public toChannelId?: string;
    @IsOptional()
    @IsString({message: "Your message must be in string format"})
    @MaxLength(4096, {message: "Your message can be no more than 4096 characters in length"})
    public contents?: string;
    // TODO: Reply to, media, etc.

    constructor(params: Partial<Message>){
        Object.assign(this, params);
    }
}
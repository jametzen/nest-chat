export class Message{
    // TODO: Provide encapsulation with getters/setters/etc.
    public id?: string;
    public ts?: number;
    public fromUserId?: string;
    public toChannelId?: string;
    public contents?: string;
    // TODO: Reply to, media, etc.

    constructor(params: Partial<Message>){
        Object.assign(this, params);
    }
}
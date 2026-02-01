export class Message{
    private id?: string;
    private ts?: number;
    private fromUserId?: string;
    private toChannelId?: string;
    private contents?: string;
    // TODO: Reply to, media, etc.

    constructor(params: Partial<Message>){
        Object.assign(this, params);
    }
}
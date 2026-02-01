export enum ChannelType{
    CHANNEL = "channel",
    CONVERSATION = "conversation"
}

export class Channel{
    private id?: string;
    private createdOn?: Date;
    private type?: ChannelType;
    private subject?: string;

    constructor(params: Partial<Channel>){
        Object.assign(this, params);
    }

    // TODO: Generic loading method that allows for more easily changing data store.
    // public static lo
}
import {Channel} from "../channel/channel";

// This is intended to aid in making data storage more generic. If we ever wanted to start fetching channel data from an RDBMS, we could implement an adapter that implemented this.
export interface ChannelProvider{
    getChannel(id: string): Channel|null;
}
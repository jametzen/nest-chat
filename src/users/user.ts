export class User{
    id: string;
    userName: string;
    first: string;
    last: string;
    token: string;

    constructor(params: Partial<User>){
        Object.assign(this, params);
    }
}
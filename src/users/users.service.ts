import { Injectable } from '@nestjs/common';
import {User} from "./user";
import userData from "../data/mock-users.json";

@Injectable()
export class UsersService {
    public getByToken(token: string): User|null{
        const user = Object.values(userData).find((usr) => usr.token === token);

        if(!user){
            return null;
        }

        return new User({...user});
    }
}

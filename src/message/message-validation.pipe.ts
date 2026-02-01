import {ArgumentMetadata, BadRequestException, Injectable, PipeTransform} from "@nestjs/common";
import {plainToInstance} from "class-transformer";
import {validate} from "class-validator";

@Injectable()
export class MessageValidationPipe implements PipeTransform {
    async transform(value: any, metadata: ArgumentMetadata) {
        if(!value){
            throw new BadRequestException("Missing message");
        }

        const typedObject = plainToInstance(metadata.metatype!, value);
        if(!typedObject){
            throw new BadRequestException("Invalid message format");
        }

        const errors = await validate(typedObject);
        if(errors.length > 0){
            const msgs = new Array<any>;
            errors.map((error)=>Object.values(error.constraints!).map((constraint)=>msgs.push({property: error.property, message: constraint as string})));
            throw new BadRequestException(msgs);
        }

        return typedObject;
    }
}

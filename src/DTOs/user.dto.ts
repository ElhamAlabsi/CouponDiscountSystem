import { IsString , IsNumber  } from "class-validator";

export class UserDto{

    @IsString()
    name :string ;

    @IsNumber()
    phoneNumber: number;

}
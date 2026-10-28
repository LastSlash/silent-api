import { IsEmail, IsNotEmpty, IsNumber, IsString, Length } from "class-validator";

export class CreateMasterDto {
    @IsString()
    @IsNotEmpty()
    @Length(2, 15)
    firstName: string;
    @IsString()
    @IsNotEmpty()
    @Length(2, 15)
    lastName: string;
    @IsNumber()
    @IsNotEmpty()
    @Length(10)
    phoneNumber: number;
    @IsEmail()
    @IsNotEmpty()
    email: string;
}
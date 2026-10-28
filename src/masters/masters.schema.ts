import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class Master extends Document {
    @Prop({type:String, isRequired:true, minlength:2, maxlength:15})
    firstName: string;
    @Prop({type:String, isRequired:true, minlength:2, maxlength:15})
    lastName: string;
    @Prop({type:Number, isRequired:true,unique:true, length:10})
    phoneNumber:number
    @Prop({type:String, isRequired:true,unique:true})
    email: string;
}
export const masterSchema = SchemaFactory.createForClass(Master)
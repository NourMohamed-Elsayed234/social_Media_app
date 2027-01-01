
import {userEnum} from "../enums/user.enum"
import { Types } from "mongoose";
import {providerEnum} from "../enums/user.enum"
export interface Iuser{
    _id?:string | undefined
    name:string,
    email:string,
    password?:string |undefined,
    FCM?:string | undefined,
    isVarified?:boolean | undefined,
    phone?:number |undefined,
    age?:number|undefined,
    role?:userEnum |undefined,
    bio?: string |undefined;
    avatar?: string |undefined,
    followers?: Types.ObjectId[] |undefined;
    following?: Types.ObjectId[] |undefined;
    isPrivate?:boolean|undefined,
    provider?:providerEnum | undefined,
    isDeleted?: boolean | undefined
    deletedAt?: Date | null
    
}

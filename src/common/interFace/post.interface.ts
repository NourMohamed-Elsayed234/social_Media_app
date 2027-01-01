import { Types } from "mongoose"
import { IAtachment } from "./Attachment.interface"
import{ IReaction} from "./reaction.interface"
import { PostprivacyEnum, PostStatusEnum } from "../enums/post.enum"


export interface IPost{
    title:string
    content:string
    image?:string | undefined 
    userId:Types.ObjectId
    attachments?:IAtachment[]
    reactions?:IReaction[]
    mentions?:Types.ObjectId[]
    sharedPost?:Types.ObjectId
    status?:PostStatusEnum
    privacy?:PostprivacyEnum
    blockComment?:boolean
    hideReactions?:boolean
    hideShare?:boolean
    commentsCount?:number
    sharesCount?:number
    isDeleted?:boolean
    deletedAt?:Date |null

}

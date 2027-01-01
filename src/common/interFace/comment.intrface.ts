
import { Types } from "mongoose"
import { IReaction } from "./reaction.interface";

export interface Icomment{
 content:string,
 userId:Types.ObjectId,
 postId:Types.ObjectId,
 parentCommentId?:Types.ObjectId,
 reactions?:IReaction[],
 repliesCount?:number,
 isDeleted?:boolean,
 deletedAt?:Date |null
}

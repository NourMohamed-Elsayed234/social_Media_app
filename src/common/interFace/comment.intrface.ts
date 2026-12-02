
import { Types } from "mongoose"

export interface Icomment{
 content:string,
 userId:Types.ObjectId,
 postId:Types.ObjectId   
}

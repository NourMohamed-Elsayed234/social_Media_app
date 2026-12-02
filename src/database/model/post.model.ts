import mongoose, { Types } from "mongoose";
import { IPost } from "../../common/interFace/post.interface";




export const PostSchema = new mongoose.Schema<IPost>({
title:{
    type:String,
    required:true
},
content:{
    type:String,
    required:true
},
image:{
    type:String,
    required:false
},
userId:{
    type:Types.ObjectId,
    ref:"user",
    required:true
}

},
{
    timestamps:true
})

export const PostModel = mongoose.model<IPost>("post",PostSchema)

import mongoose from "mongoose";
import { Icomment } from "../../common/interFace/comment.intrface";
import { Types } from "mongoose";



export const CommentSchema = new mongoose.Schema<Icomment>({
    content: {
        type: String,
        required: true,
    },
    userId: {
        type:Types.ObjectId,
        ref:"user",
        required:true
    },
    postId: {
        type:Types.ObjectId,
        ref:"post",
        required:true
    }
},
{
    timestamps:true
}
)

export const CommentModel = mongoose.model<Icomment>("comment", CommentSchema)

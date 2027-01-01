import mongoose from "mongoose";
import { Icomment } from "../../common/interFace/comment.intrface";
import { Types } from "mongoose";
import { ReactionEnum } from "../../common/enums/post.enum";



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
    },
    parentCommentId:{
        type:Types.ObjectId,
        ref:"comment",
        required:false
    },
    reactions:[{
        userId:{
            type:Types.ObjectId,
            ref:"user",
            required:true
        },
        type:{
            type:String,
            enum:Object.values(ReactionEnum),
            required:true
        }
    }],
    repliesCount:{
        type:Number,
        default:0
    },
    isDeleted:{
        type:Boolean,
        default:false
    },
    deletedAt:{
        type:Date,
        default:null
    }
},
{
    timestamps:true
}
)
CommentSchema.index({postId:1,parentCommentId:1,createdAt:-1})

CommentSchema.pre(/^find/, function () {
  const query = this as mongoose.Query<unknown, unknown>;
  const filter = query.getFilter() as Record<string, unknown>;
  if (filter.includeDeleted === true) {
    delete filter.includeDeleted
    return;
  }
  query.where({ isDeleted: { $ne: true } })
})
export const CommentModel = mongoose.model<Icomment>("comment", CommentSchema)

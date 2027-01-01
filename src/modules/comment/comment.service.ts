

import { dataBaseRepository } from "../../database/Repository/dataBaseRepository"
import { CommentModel } from "../../database/model/comment.model"
import { Types } from "mongoose"
import { BadRequestException,NotFoundException } from "../../common/exeptions/error.exeption"
import {IPost} from "../../common/interFace/post.interface"
import { PostModel } from "../../database/model/post.model"
import { Icomment } from "../../common/interFace/comment.intrface"

export class commentApplication{
private commentReposatory : dataBaseRepository<Icomment>
private postReposatory : dataBaseRepository<IPost>
constructor(){
    this.commentReposatory = new dataBaseRepository<Icomment>(CommentModel)
    this.postReposatory = new dataBaseRepository<IPost>(PostModel)
}

async createComment(postId: string, userId: string, data:Icomment): Promise<Icomment> {
       let { content } = data
        const post = await this.postReposatory.findOne({ filter: { _id: new Types.ObjectId(postId) }, });
        if (!post){
             throw new NotFoundException("post not found");
        } 
        let creatComment = await this.commentReposatory.create({
            content: data.content as string,
            postId: new Types.ObjectId(postId),
            userId: new Types.ObjectId(userId),
        })
        return creatComment
    }

 async getAllComments(postId:string):Promise<Icomment[]>{
    const comments = await this.commentReposatory.findAll({filter:{postId:new Types.ObjectId(postId)}})
    if(!comments){
        throw new NotFoundException("comments not found")
    }
    return comments

}
async getCommentById(commentId:string):Promise<Icomment>{
   const comment = await this.commentReposatory.findOne({filter:{_id:commentId}})
   if(!comment){
       throw new NotFoundException("comment not found")
   }
   return comment

}
 async updateComment(commentId:string,userId:string,data:Icomment):Promise<Icomment>{
     const comment = await this.commentReposatory.findOne({filter:{_id:commentId}})
     if(!comment){
         throw new NotFoundException("comment not found")
     }
     if(comment.userId.toString() !== userId){
         throw new BadRequestException("you are not the owner of this comment")
     }
     const updateComment = await this.commentReposatory.update({filter:{_id:commentId,isDeleted:{$ne:true}},update:data})
     if(!updateComment){
         throw new NotFoundException("somthing went wrong")
     }
     return updateComment
 }
 async deleteComment(commentId:string,userId:string):Promise<{ deletedComment:Icomment;isReply: boolean}>{
     const comment = await this.commentReposatory.findOne({filter:{_id:commentId}})
     if(!comment){
         throw new NotFoundException("comment not found")
     }
     if(comment.userId.toString() !== userId){
         throw new BadRequestException("you are not the owner of this comment")
     }
     const deletedComment = await this.commentReposatory.update({
    filter: { _id: commentId },
    update: { isDeleted: true, deletedAt: new Date() },
     })
     if(!deletedComment){
         throw new NotFoundException("somthing went wrong")
     }
     const isReply = Boolean(comment.parentCommentId)
     if(isReply){
        await this.commentReposatory.update({filter:{_id:comment.parentCommentId},update:{$inc:{repliesCount:-1}}})
     }
     return {deletedComment,isReply}
 }
 async createReplay(parentCommentId: string, userId: string, data:Icomment):Promise<Icomment>{
    const parentComment= await this.commentReposatory.findOne({filter:{_id:parentCommentId}})
    if(!parentComment){
        throw new NotFoundException("parent comment not found")
    }
    const reply = await this.commentReposatory.create({
        content:data.content,
        postId:parentComment.postId,
        userId: new Types.ObjectId(userId),
        parentCommentId: new Types.ObjectId(parentCommentId)
    
    })
    await this.commentReposatory.update({filter:{_id:parentCommentId},update:{$inc:{repliesCount:1}}})
    return reply
 }
 async getReplyComment(commentId:string):Promise<Icomment[]> {
   return await this.commentReposatory.findAll({filter:{
    parentCommentId: new Types.ObjectId(commentId)}}) 
 }
}

export const commentService = new commentApplication()

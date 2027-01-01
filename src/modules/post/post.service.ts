
import {dataBaseRepository} from "../../database/Repository/dataBaseRepository";
import {IPost} from "../../common/interFace/post.interface";
import {PostModel} from "../../database/model/post.model"
import { BadRequestException } from "../../common/exeptions/error.exeption";
import { Types } from "mongoose";
import { NotFoundException, ForbiddenException } from "../../common/exeptions/error.exeption";
export class postApplication {
    private postReposatory : dataBaseRepository<IPost>
    constructor() {
        this.postReposatory = new dataBaseRepository<IPost>(PostModel)        
    }

    async createPost(data:IPost, userId: string,file:Express.Multer.File): Promise<IPost> {
        let{title,content}=data
       const image = file ? file.path : undefined
       let createPost = await this.postReposatory.create({title,content,image:image,userId:new Types.ObjectId(userId)})
         return createPost  
    } 
    async getAllPosts(userId:string):Promise<IPost[]>{
       return await this.postReposatory.findAll({filter:{userId:new Types.ObjectId(userId)}})
        
    }  
    async getpostById(id:string):Promise<IPost>{
        const post = await this.postReposatory.findOne({filter:{_id:id}})
        if(!post){
            throw new NotFoundException("post not found")
        }
        return post
    }
    async updatePost(id:string,userId: string,data:IPost,file:Express.Multer.File):Promise<IPost>{
        const{title,content} = data
        const post = await this.postReposatory.findOne({ filter:{ _id: new Types.ObjectId(id)}})
        if(!post){
            throw new NotFoundException("post not found")
        }
        if (post.userId.toString() !== userId) {
        throw new ForbiddenException("you are not the owner of this post");
    }
           const updateData: Partial<IPost> = {}
           if (title) updateData.title = title
           if (content) updateData.content = content
           if (file) updateData.image = file.path

    const updatedPost = await this.postReposatory.update({
        filter: { _id: id ,isDeleted:{$ne:true}},
        update: updateData,
    })
    if (!updatedPost) throw new NotFoundException("post not found");
    return updatedPost
}
     async deletePost(id:string,userId: string):Promise<IPost>{
        const post = await this.postReposatory.findOne({ filter:{ _id: new Types.ObjectId(id)}})
        if(!post){
            throw new NotFoundException("post not found")
        }
        if (post.userId.toString() !== userId) {
        throw new ForbiddenException("you are not the owner of this post");
    }
          
    const deletedPost = await this.postReposatory.update({
     filter: { _id: id },
    update: { isDeleted: true, deletedAt: new Date() },
  })
    if (!deletedPost){
     throw new NotFoundException("somthing went wrong");
    } 
    return deletedPost
}
 async getOnePost(postId:string){
    let postData = await this.postReposatory.findById({ id: postId })
    if(!postData){
        throw new BadRequestException("post not found")
    }
    return postData
 }
 async createPostGql(data:any){
    let createPost = await this.postReposatory.create(data)
    if(!createPost){
        throw new BadRequestException("somthing went wrong")
    }
    return "post created succssfully"
 }

}
export const postService = new postApplication()

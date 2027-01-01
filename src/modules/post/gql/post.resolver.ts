
import { postService } from "../post.service";
import { PostprivacyEnum, PostStatusEnum } from "../../../common/enums/post.enum";
import { Gqlvalidation } from "../../../common/services/validation.service";
import { createPost } from "../post.validation";

export class PostResolver {
  constructor() {}

 async getOnePost (parent: unknown, args: { postId: string }) {
    let { postId } = args;
    let data = await postService.getOnePost(postId)
    return data;
  }
  async createPost(parent: unknown,args:{title:string,content:string,status:PostStatusEnum,privacy:PostprivacyEnum,blockComment:boolean,hideReactions:boolean,hideShare:boolean},ctx:any){
    let value = await Gqlvalidation(createPost,args,ctx)
    let{title,content,status,privacy,blockComment,hideReactions,hideShare}=args
    let data = await postService.createPostGql({title,content,userId:ctx.req.raw.userId,status,privacy,blockComment,hideReactions,hideShare})
     return data
  }
}

export const postresolver = new PostResolver()

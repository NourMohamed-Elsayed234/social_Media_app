import { Router } from "express";
import {Request,Response,NextFunction} from "express"
import { successResponse } from "../../common/exeptions/success.exeption";
import { postService } from "./post.service";
import {upload} from "../../common/utils/multer"
import { multerEnum } from "../../common/enums/multer.enum";
import {validation} from "../../common/services/validation.service"
import { postSchema } from "./post.validation";
import { auth } from "../../common/middleware/middleware.auth";
import { IReqest } from "../../common/interFace/request.interface";
import { updatePostSchema } from "./post.validation";
const router = Router()


router.post("/create-post",auth,upload({storagekey:multerEnum.DiskStorage}).single("image"),
validation(postSchema),async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await postService.createPost(req.body,req.userId as string,req.file as Express.Multer.File)
    successResponse({res,message:"post created successfully",data})
})
router.get("/get-all-posts",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await postService.getAllPosts(req.userId as string)
    successResponse({res,message:"posts fetched successfully",data})
})
router.get("/get-post-by-id/:id",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await postService.getpostById(req.params.id as string)
    successResponse({res,message:"post fetched successfully",data})
})
router.patch("/update-post/:id",auth,upload({storagekey:multerEnum.DiskStorage}).single("image"),validation(updatePostSchema),async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await postService.updatePost(req.params.id as string,req.userId as string,req.body,req.file as Express.Multer.File)
    successResponse({res,message:"post updated successfully",data})
})
router.delete("/delete-post/:id",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await postService.deletePost(req.params.id as string,req.userId as string)
    successResponse({res,message:"post deleted successfully",data})
})









export default router

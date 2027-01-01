import { Router } from "express";
import {Request,Response,NextFunction} from "express"
import {commentService} from "./comment.service"
import { successResponse } from "../../common/exeptions/success.exeption";
import { IReqest } from "../../common/interFace/request.interface";
import { auth } from "../../common/middleware/middleware.auth";
const router = Router()




router.post("/create-comment/:postId",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await commentService.createComment(req.params.postId as string,req.userId as string,req.body)
    successResponse({res,message:"comment created successfully",data})
})
 
router.get("/get-all-comments/:postId",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await commentService.getAllComments(req.params.postId as string)
    successResponse({res,message:"comments fetched successfully",data})
})
router.get("/get-comment-by-id/:commentId",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await commentService.getCommentById(req.params.commentId as string)
    successResponse({res,message:"comment fetched successfully",data})
})
router.patch("/update-comment/:commentId",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let data = await commentService.updateComment(req.params.commentId as string,req.userId as string,req.body)
    successResponse({res,message:"comment updated successfully",data})
})
router.delete("/delete-comment/:commentId",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
    let {deletedComment,isReply}= await commentService.deleteComment(req.params.commentId as string,req.userId as string)
    const message = isReply?"reply deleted successfully" : "comment deleted successfully"
    successResponse({res,message:message,data:deletedComment})
})


router.post("/create-reply/:commentId",auth,async(req:IReqest, res: Response, next: NextFunction) => {
  let data = await commentService.createReplay(req.params.commentId as string, req.userId as string, req.body)
  successResponse({res,message:"done",data})
})
router.get("/get-replyes-comment/:commentId",auth,async(req:IReqest, res: Response, next: NextFunction)=>{
    let data = await commentService.getReplyComment(req.params.commentId as string)
    successResponse({res,message:"done",data})
})





export default router

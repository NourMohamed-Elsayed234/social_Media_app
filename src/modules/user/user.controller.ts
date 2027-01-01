import { Router } from "express";
import { auth } from "../../common/middleware/middleware.auth";
const router = Router()
import {Request,Response,NextFunction} from "express"
import userService from "./user.service";
import { successResponse } from "../../common/exeptions/success.exeption";
import { JwtPayload } from "jsonwebtoken";
import { IReqest } from "../../common/interFace/request.interface";
import { validation } from "../../common/services/validation.service";
import { UserSchema } from "./user.validation";




router.get("/get-profile",auth,async (req:IReqest, res: Response, next: NextFunction): Promise<any>=>{
const data = await userService.getProfile(req.userId as string)
successResponse({res,message:"done",data})
})
router.patch("/update-profile",validation(UserSchema),auth,async (req:IReqest, res: Response, next: NextFunction): Promise<any>=>{
    const data = await userService.updateProfile(req.userId as string,req.body)
      successResponse({res,message:"profile updated successfully",data})
})
router.patch("/follow/:targetId",auth,async (req:IReqest, res: Response, next: NextFunction): Promise<any>=>{
   const currentUserId = req.userId as string
    const data = await userService.toggleFollow(currentUserId,req.params.targetId)
    successResponse({ res, message: data.message, data })
})

router.get("/search",auth,async(req:IReqest, res: Response, next: NextFunction): Promise<any>=>{
    const currentUserId = req.userId as string
    const data = await userService.sarchUsers(currentUserId,req.query.q)
    successResponse({ res, message: "users fetched successfully", data })
})
router.get("/suggestions",auth,async(req:IReqest, res: Response, next: NextFunction): Promise<any>=>{
    const currentUserId = req.userId as string
    const data = await userService.getSuggestions(currentUserId)
    successResponse({ res, message: "suggestions fetched successfully", data })
})
router.patch("/toggle-privacy",auth,async(req:IReqest, res: Response, next: NextFunction): Promise<any>=>{
    const currentUserId = req.userId as string
    const data = await userService.togglePrivacy(currentUserId)
    successResponse({ res, message: "privacy toggled", data })
})
router.delete("/delete-account",auth,async(req:IReqest,res:Response,next:NextFunction)=>{
   let data = await userService.deleteAccount(req.userId as string)
   successResponse({res,message:"account deleted successfully",data})
})
export default router

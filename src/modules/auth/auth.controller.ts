import { NextFunction, Response, Router} from "express";
import { Request } from "express";
import authService from "./auth.service"
import {globalErrorHandling} from "../../common/utils/handlinngError"
import { validation } from "../../common/services/validation.service";
import { loginSchema, sighUpSchema } from "./auth.validation";
import { successResponse } from "../../common/exeptions/success.exeption";
import { auth } from "../../common/middleware/middleware.auth";
import { IReqest } from "../../common/interFace/request.interface";
import { JwtPayload } from "jsonwebtoken";
import { upload } from "../../common/utils/multer";
import { multerEnum } from "../../common/enums/multer.enum";
const router:Router = Router()


router.post("/sighUp",upload({storagekey:multerEnum.MemoryStorage}).single("image"),validation(sighUpSchema),async(req:Request,res:Response):Promise<any>=>{
   let data = await authService.sighUp(req.body,req.file as Express.Multer.File)
     successResponse({res,message:"sighUP succssfully",data})

})
router.post("/login",validation(loginSchema),async(req:Request,res:Response):Promise<any>=>{
   let data = await authService.login(req.body)
  successResponse({res,message:"login succssfully",data})
})
router.get("/get-user-by-id",auth,async(req:IReqest,res:Response)=>{
   let data = await authService.getUserById(req.userId as string)
    successResponse({res,message:"done",data})
})
router.get("/varfiy-account",async(req:IReqest,res:Response)=>{
   let data = await authService.varfiyAccount(req.query)
   successResponse({res,message:"account varified",data})
})
router.post("/gnreate-new-access-token",async(req:Request,res:Response)=>{
    let accesstoken = await authService.gnreateAccessToken(req.body)
    successResponse({res,message:"new access token",data:accesstoken})
})

router.post("/log-out",auth,async(req:Request,res:Response)=>{
    const authHeader = req.headers.authorization as string
    const token = authHeader.split(" ")[1]
    let data = await authService.logOut(token)
    successResponse({res,data})
})
router.post("/forget-password",auth,async(req:Request,res:Response,next:NextFunction)=>{
const data = await authService.forgetPssword(req.body.email)
successResponse({res,message:data.message,data})

})
 router.post("/reset-password",auth,async(req:Request,res:Response,next:NextFunction)=>{
const data = await authService.resetPassword(req.body)
successResponse({res,message:data.message,data})
})
router.post("/loginWithGmail",async(req:Request, res: Response, next: NextFunction): Promise<any>=>{
    const { idToken } = req.body
    let data = await authService.sighUpandLoginWithGoogle(idToken)
    successResponse({res,message:"done",data})
})



export default router

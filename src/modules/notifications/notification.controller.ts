import  { Router } from "express"
import { Request, Response } from "express"
import { successResponse } from "../../common/exeptions/success.exeption"
import { notificationService } from "./notification.service"
import { auth } from "../../common/middleware/middleware.auth"
import { IReqest } from "../../common/interFace/request.interface"

const router = Router()



//for testing

// router.post("/send-notification",async(req:Request,res:Response)=>{
// let {token } = req.body
//   await  notificationService.sendNotfication({token,notification:{title:"test",body:"test"}})
//   return successResponse({res,data:"notification sent"})
// })
router.post("/token",auth,async(req:IReqest,res:Response)=>{
    const {FCMToken} = req.body
    await notificationService.addFCM(req.userId as string,FCMToken)
    successResponse({res,data:"token added"})
})
router.post("/send",auth,async(req:IReqest,res:Response)=>{
    const tokens = await notificationService.getFCMs(req.userId as string)
    if(!tokens.length){
        return successResponse({res,data:"no tokens found"})
    }
await notificationService.sendNotifications({ userId: req.userId as string, tokens, notification: { title: "test", body: "test" },})
    return successResponse({res,data:"notifications sent"})
})



export default router

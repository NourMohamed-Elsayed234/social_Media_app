import express, { NextFunction } from "express"
import { Request,Response } from "express"
import authRouter from "./modules/auth/auth.controller"
import userRouter from "./modules/user/user.controller"
import postRouter from "./modules/post/post.controller"
import CommentRouter from "./modules/comment/comment.controller"
import notifictionRouter from "./modules/notifications/notification.controller"
import{globalErrorHandling} from "./common/utils/handlinngError"
import {successResponse} from "./common/exeptions/success.exeption"
import { rateLimit } from 'express-rate-limit'
import cors from "cors"
import { env } from "./config/env.service"
import {dataBaseConnection} from "./database/connection"
import{redisConnection} from "./common/services/radis.service"
import { s3Service } from "./common/services/cloude.service"
import { s3GetFile } from "./common/services/cloude.service"
import { BadRequestException } from "./common/exeptions/error.exeption"

const app = express()



const limit = rateLimit({
    windowMs:10*60*1000,
    limit:100,
    message:"to many requests"
})

app.use(cors({
  origin:"*"
}))
app.use(express.json())
app.use("/auth",authRouter)
app.use("/user",userRouter)
app.use("/post",postRouter)
app.use("/comment",CommentRouter)
app.use("/notification",notifictionRouter)
dataBaseConnection()
redisConnection.connect()

app.get("/",(req:Request,res:Response)=>{
   return successResponse({res,data:"test"})
   res.json("server is running")
})

app.use(globalErrorHandling)
app.use("/uploads/*path",async(req:Request,res:Response)=>{
   try{
     let {path} = req.params as {path:string[]}
      let key = path.join("/") 
      let {Body,ContentType} = await s3Service.getSAsset({Key:key}) 
      s3GetFile(Body as NodeJS.ReadableStream,res)
      res.setHeader("Content-Type", ContentType || "application/octet-stream")
       res.set("Cross-Origin-Resource-Policy", "cross-origin")
      return res
   }catch(error){
     throw new BadRequestException("s3 image not found")
   }
})    


app.listen(env.port,()=>{
    console.log(`server is running on port ${env.port}`)
})



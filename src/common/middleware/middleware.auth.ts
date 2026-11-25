import jwt, { JwtPayload } from "jsonwebtoken"
import { env } from "../../config/env.service.js";
import { BadRequestException, NotFoundException } from "../exeptions/error.exeption.js"
import { NextFunction,Request,Response } from "express";

import {IReqest} from "../interFace/request.interface.js"
import { redisConnection } from "../services/radis.service.js";

export const auth =async(req:IReqest, res:Response, next:NextFunction) => {
    try {
         if(!req.headers.authorization){
          throw new BadRequestException("token is not found")
         }
        const [flag, token] = req.headers.authorization.split(" ")  
        if(!token){
        throw new BadRequestException("token is not found")
        }
        switch (flag) { 
             case "Basic":

            const basicData = Buffer.from(token, "base64").toString()
            console.log(basicData)
            let [email, password] = basicData.split(":")
            break
            case "Bearer": {
                const isBlacklisted = await redisConnection.get(`blacklist:${token}`);
               if (isBlacklisted) {
               throw new BadRequestException( "Token is revoked or expired. Please sign in again.")
                }
                const decoded = jwt.decode(token) as JwtPayload
                let signature

                switch (decoded?.aud) {
                    case "user":
                        signature = env.UserSignature
                        break
                    case "admin":
                        signature = env.adminSignature
                        break
                    default:
                        throw new BadRequestException("invalid audience")
                }

               const verified = jwt.verify(token, signature) as JwtPayload;
                req.userId = (verified.id || verified._id) as string;
                break;
            }
            default:
                throw new BadRequestException( "invalid token type")
        }
        next()
    } catch (err) {
       if (err instanceof Error) {
    console.log(err.message);
  }
  next(err)
    }
    
}

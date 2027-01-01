
import jwt, { JwtPayload } from "jsonwebtoken"
import {env} from "../../config/env.service.js"
import { BadRequestException } from "../exeptions/error.exeption.js"
import { Iuser } from "../interFace/user.interface.js"
import { userEnum } from "../enums/user.enum.js"
import { redisConnection } from "./radis.service.js"



export const gnerateNewAccessToken =(refereshtoken:string)=>{
let data = jwt.decode(refereshtoken) as JwtPayload
if(!data){
    throw new BadRequestException("invalid data")
}
let signature :string = ""
let refreshSignature:string= ""
let aud:string = ""
switch (data.aud) {  
    case "admin":
        signature = env.adminSignature
        refreshSignature = env.adminRefreshSignature
        aud= "admin" 
        break;
    case "user":
        signature= env.UserSignature
        refreshSignature = env.userRefreshSignature
          aud = "user" 
        break;
    default:
        break;
}
let decodeRefreashToken = jwt.verify(refereshtoken,refreshSignature) as JwtPayload
let accesstoken = jwt.sign({id:decodeRefreashToken.id},signature,{expiresIn:"30min",audience:aud})
 
 return {accesstoken}
 
}

export const gnerateToken =(user:Iuser)=>{
let signature:string=""
let refreshSignature:string=""
let aud:string =""
switch (user.role) {
    case userEnum.admin:
        signature = env.adminSignature
        refreshSignature = env.adminRefreshSignature
        aud= "admin" 
        break;
    case userEnum.User:
        signature= env.UserSignature
        refreshSignature = env.userRefreshSignature
          aud = "user" 
        break;
    default:
        break;
}
 let accesstoken = jwt.sign({id:user._id},signature,{expiresIn:"30min",audience:aud})
 let refereshtoken = jwt.sign({id:user._id},refreshSignature,{expiresIn:"1y",audience:aud})
 return {accesstoken,refereshtoken}
 
}

export const decodedToken = async(authorization:string)=>{
try {
         if(!authorization){
          throw new BadRequestException("token is not found")
         }
        const [flag, token] = authorization.split(" ")  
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
               return (verified.id || verified._id) as string;
                break;
            }
            default:
                throw new BadRequestException( "invalid token type")
        }
    } catch (err) {
       if (err instanceof Error) {
    console.log(err.message);
  }
    }

}

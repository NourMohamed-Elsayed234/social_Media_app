
import jwt, { JwtPayload } from "jsonwebtoken"
import {env} from "../../config/env.service.js"
import { BadRequestException } from "../exeptions/error.exeption.js"
import { Iuser } from "../interFace/user.interface.js"
import { userEnum } from "../enums/user.enum.js"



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


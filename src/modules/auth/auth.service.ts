 

import { base64Charset } from "zod/v4/core"
import { BadRequestException, ConflictException, NotFoundException } from "../../common/exeptions/error.exeption"
import { Iuser } from "../../common/interFace/user.interface"
import { genrateCompare, genrateHash } from "../../common/services/incerption.service"
import { gnerateNewAccessToken, gnerateToken } from "../../common/services/token.service"
import { UserModel } from "../../database/model/user.model"
import { dataBaseRepository } from "../../database/Repository/dataBaseRepository"
import {redisConnection} from "../../common/services/radis.service"
import { string } from "zod"
import { sendEmail } from "../../common/services/email.service"
import jwt, { JwtPayload } from "jsonwebtoken"
import {env} from "../../config/env.service"
import { OAuth2Client } from "google-auth-library";
import {providerEnum} from "../../common/enums/user.enum"
import {userEnum} from "../../common/enums/user.enum"
import {s3Service} from "../../common/services/cloude.service"
import { notificationService, NotificationService } from "../notifications/notification.service"
 export class AuthApplication{
private authRopository :dataBaseRepository<Iuser>
private notificationService: NotificationService

constructor(){
this.authRopository = new dataBaseRepository<Iuser>(UserModel)
this.notificationService = notificationService

}
    async login(data:Iuser):Promise<{message:string,accesstoken:string,refereshtoken:string}>{
    let {email ,password,FCM} = data
    let existUser= await this.authRopository.findOne({filter:{email,includeDeleted: true}})
    if(!existUser){
        throw new NotFoundException("user not found")
    }
    if(existUser.isDeleted){
      throw new BadRequestException("this account has been deleted")
    }
    if(!existUser.isVarified){
        throw new BadRequestException("user not varified ,cheack your email for OTP")
    }
    let matchPassword = await genrateCompare({plainText:password as string,hashedText:existUser.password as string})
    if(!matchPassword){
        throw new NotFoundException("password not match")
    }
    const userId = String(existUser._id)
     if(FCM){
      await this.notificationService.addFCM(userId,FCM)
    }
    const tokens = await this.notificationService.getFCMs(userId)
   if (tokens.length > 0) {
  await this.notificationService.sendNotifications({
    userId,
    tokens,
    notification: {
      title: "login session",
      body: "new login",
    },
  })
}
   
    let{accesstoken,refereshtoken} = await gnerateToken(existUser)

    return {message:"user login succssfully",accesstoken,refereshtoken}

    }
    async sighUp(data:Iuser,file:Express.Multer.File):Promise<any>{
        let{name,email,password,phone,age}=data
        let exeistUser = await this.authRopository.findOne({filter:{email,includeDeleted: true}})
        if(exeistUser?.isDeleted){
          throw new ConflictException("account id deleted,please restore it or contact support")
        }
        if(exeistUser){
            throw new ConflictException("email allready exiest")
        }
        let hashPassword = await genrateHash({plainText:password as string})
        if(!hashPassword){
            throw new BadRequestException("password not hashed")
        }
        let otp = Math.round(Math.random()*1000000)
        let key :string | undefined
        if(file){
          key =  await s3Service.createPreSignedUrl({originalname:file.originalname})
        }
        let addedUser = await this.authRopository.create({name,email,password:hashPassword,phone,age,avatar:key})
        await redisConnection.set(`${addedUser._id}:OTP`,String(otp),180)

        let{accesstoken} = await gnerateToken(addedUser)
         let html= `<h1>welcom</h1>
       <a href="http://localhost:3000/auth/varfiy-account?token=${accesstoken}"> complete your varfication`

        await sendEmail({to:addedUser.email,subject:"sighUp", html:html})
        if(!addedUser){
        throw  new BadRequestException("somthing went wrong")
        }
         return addedUser
    } 
    async  getUserById(id:string):Promise<any>{
        let getUser = await this.authRopository.findOne({filter:{_id: id}})
        if(!getUser){
            throw new BadRequestException("user not found")
        }
        return getUser
    }
     async varfiyAccount(query:any):Promise<any>{
        let {token} = query
        let decoded = jwt.decode(token) as JwtPayload
        if(!decoded || !decoded?.id){
            throw new BadRequestException("invalid token")
        }
        let updatedUser = await this.authRopository.update({filter:{_id: decoded.id },update:{isVarified: true }})
       return  updatedUser
   }
   async gnreateAccessToken(body:JwtPayload):Promise<any>{
    let {refereshtoken}= body
    if (!body?.refereshtoken) {
  throw new BadRequestException("refresh token is required");
}
    let {accesstoken} = gnerateNewAccessToken(refereshtoken) as JwtPayload
    if(accesstoken){
        return accesstoken
    }else{
        throw new BadRequestException("invalid token")
    }
   }
  async logOut(token:string|undefined):Promise<any>{
    await redisConnection.set(`blacklist:${token}`, "revoked", 24 * 60 * 60)
    return "logOut succssfully"
   }
   async forgetPssword(email:string):Promise<{ message: string }>{
    let user = await this.authRopository.findOne({filter:{email}})
    if(!user){
        throw new BadRequestException("user not found")
    }
    let opt = Math.round(Math.random()*1000000)
    await redisConnection.set(`reset-otp:${email}`,String(opt),600)
    await sendEmail({to:user.email,subject:"reset password otp",html:`<h1>your OTP ${opt}</h1>`})
      
    return {message:"otp send your email"}
   }
    async resetPassword(data:{email:string,otp:string,newpassword:string}): Promise<{ message: string }>{
        let {email,otp,newpassword} = data
        let existUser = await this.authRopository.findOne({filter:{email}})
         if(!existUser){
            throw new BadRequestException("user not found")
         }
         const saveOtp = await redisConnection.get(`reset-otp:${email}`)
         if(!saveOtp || saveOtp !== otp){
            throw new BadRequestException("Invalid or expired OTP")
         }
         const hashPassword = await genrateHash({plainText:newpassword})
         const updateUser = await this.authRopository.update({
            filter: { _id: existUser._id! },
            update: { password: hashPassword },
            options: { new: true }
         })
         if(!updateUser){
           throw new BadRequestException("Failed to update password") 
         }
         await redisConnection.del(`reset-otp:${email}`)
         return {message:"Password reset successfully"}

    }
    async verifyGoogleAccount(idToken: string) {
  const ticket = await client.verifyIdToken({
    idToken,
    audience: env.webClintId,
  });
  const payload = ticket.getPayload();
  console.log(payload)
  if (!payload || !payload.email) {
    throw new BadRequestException("invalid google token");
  }
  if (!payload.email_verified) {
    throw new BadRequestException("email is not verified");
  }
  return payload;
    }
 async sighUpandLoginWithGoogle(idToken: string) {
 const {name,email,picture,email_verified} = await this.verifyGoogleAccount(idToken)
 if(!email){
    throw new BadRequestException("email not found")
 }
 let existUser = await this.authRopository.findOne({filter:{email}})
 if(existUser){
  if(existUser.provider == providerEnum.System){
    throw new BadRequestException("This email is already registered using standard login. Please log in with your password.")
  }
 const tokens = gnerateToken(existUser)
  return {
    message: "Login successfully",
    accesstoken: tokens.accesstoken,
    refereshtoken: tokens.refereshtoken,
  }
}
  let newUser = await this.authRopository.create({
  name: String(name || email.split("@")[0]),
  email,
  avatar: picture || "",
  provider: providerEnum.google,
  isVarified: Boolean(email_verified),
  role: userEnum.User
});
  if(!newUser){
   throw new BadRequestException("user not created")
  }
   let token = gnerateToken(newUser);
   return { message: "Account created and logged in successfully",accesstoken:token,refereshtoken:token }
    }

 }

let authService = new AuthApplication()
export default authService
const client = new OAuth2Client(process.env.WEB_CLIENT_ID)



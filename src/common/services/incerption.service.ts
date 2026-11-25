import { env } from "../../config/env.service.js"
import bcrypt, { compare } from "bcrypt"


export const genrateHash =async ({plainText,Salt= env.Salt as string}:{plainText:string,Salt?:string})=>{
 let hashData = await bcrypt.hash(plainText,Number(Salt))
 return hashData
}
export const genrateCompare = async ({plainText,hashedText}:{plainText:string,hashedText:string})=>{
 return await bcrypt.compare(plainText,hashedText)


}

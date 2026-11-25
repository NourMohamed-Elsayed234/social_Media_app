import dotenv from "dotenv"
import path from "path"


dotenv.config({path:path.resolve(`./.env.${process.env.NODE_ENV}`)})

let port = process.env.PORT as string
let databaseUri = process.env.DATABASE_URI as string
let Salt = process.env.SALT_ROUND as string
let mode = process.env.MODE as string
let UserSignature = process.env.USER_SIGNATURE as string
let userRefreshSignature =process.env.USER_REFRESH_SIGNATURE as string
let adminSignature = process.env.ADMIN_SIGNATURE as string
let adminRefreshSignature = process.env.ADMIN_REFRESH_SIGNATURE as string
let email = process.env.EMIL as string
let appPassword =process.env.APP_BASSWORD as string
let redis_uri = process.env.REDIS_URI as string
let webClintId = process.env.WEB_CLIENT_ID as string
export const env = {
    port , 
    databaseUri,
    Salt,
    mode,
    UserSignature,
   userRefreshSignature,
   adminSignature,
   adminRefreshSignature,
   email,
   appPassword,
   redis_uri,
   webClintId
}

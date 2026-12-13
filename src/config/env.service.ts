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
let AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID as string
let AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY as string
let AWS_REGION = process.env.AWS_REGION as string
let AWS_BUCKET_NAME = process.env.AWS_BUCKET_NAME as string
let FIREBASE_SERVICE_ACCOUNT = process.env.FIREBASE_SERVICE_ACCOUNT as string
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
   webClintId,
   AWS_ACCESS_KEY_ID,
   AWS_SECRET_ACCESS_KEY,
   AWS_REGION,
   AWS_BUCKET_NAME,
   FIREBASE_SERVICE_ACCOUNT
}

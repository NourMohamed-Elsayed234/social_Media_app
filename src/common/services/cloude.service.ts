import { ObjectCannedACL, S3Client,PutObjectCommand,HeadObjectCommand} from "@aws-sdk/client-s3";
import {env} from "../../config/env.service"
import { multerEnum } from "../enums/multer.enum";
import {createReadStream}from "fs"

export class S3Service{
    private client : S3Client
    constructor(){
        this.client = new S3Client({
         region:env.AWS_REGION,
         credentials:{
            accessKeyId:env.AWS_ACCESS_KEY_ID,
            secretAccessKey:env.AWS_SECRET_ACCESS_KEY
         }
        })    
    }
    async uploadFile({
        storageKey =multerEnum.DiskStorage,
        Bucket = env.AWS_BUCKET_NAME,
        path="general",
        ACL = ObjectCannedACL.private,
        file,
        contentType
    }:{
        storageKey?:multerEnum,
        Bucket?:string,
        path?:string,
        ACL?:ObjectCannedACL,
        file:Express.Multer.File,
        contentType?:string
    }){
        const key = `socialMedia ${file.originalname}`


        const command = new PutObjectCommand({
            Bucket,
            Key:key,
            ACL,
            Body:storageKey === multerEnum.MemoryStorage ? file.buffer: createReadStream(file.path),
             ContentType: file.mimetype || contentType
        
        })
        await this.client.send(command)
        return key
            
    }
}
export const s3Service = new S3Service()


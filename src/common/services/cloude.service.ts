import { ObjectCannedACL, S3Client,PutObjectCommand,HeadObjectCommand,} from "@aws-sdk/client-s3";
import {env} from "../../config/env.service"
import { multerEnum } from "../enums/multer.enum";
import {createReadStream}from "fs"
import { Upload } from "@aws-sdk/lib-storage";
import { GetObjectCommand ,DeleteObjectCommand} from "@aws-sdk/client-s3";
import { promisify } from "util";
import { pipeline } from "stream";
import {getSignedUrl} from "@aws-sdk/s3-request-presigner"
export const s3GetFile = promisify(pipeline);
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
    
   async uploadLargeAsset({
  storageKey = multerEnum.MemoryStorage,
  Bucket = env.AWS_BUCKET_NAME,
  path = "general",
  ACL = ObjectCannedACL.private,
  file,
  contentType,
  partSize = 5,
}: {
  storageKey?: multerEnum;
  Bucket?: string;
  path?: string;
  ACL?: ObjectCannedACL;
  file: Express.Multer.File;
  contentType?: string;
  partSize?: number;
}) {
  const key = `socialMedia/${path}/${Math.round(Math.random() * 100000)}-${file.originalname}`;

  const uploadFile = new Upload({
    client: this.client,
    params: {
      Bucket,
      Key: key,
      ACL,
      Body:
        storageKey === multerEnum.MemoryStorage
          ? file.buffer
          : createReadStream(file.path),
      ContentType: file.mimetype || contentType,
    },
    partSize: partSize * 1024 * 1024,
  })

  uploadFile.on("httpUploadProgress", (progress) => {
    const percent = ((progress.loaded as number) / (progress.total as number)) * 100;
    console.log(`Upload progress: ${percent.toFixed(2)}%`);
  })

 await uploadFile.done();
  return key
  
}

async getSAsset({
    Bucket = env.AWS_BUCKET_NAME,
    Key
}:{
    Bucket?:string,
    Key:string
}){
    const image = new GetObjectCommand({
        Bucket,
        Key
    })
   return await this.client.send(image)
}

  async deleteAsset({
    Bucket = env.AWS_BUCKET_NAME,
    Key
}:{
    Bucket?:string,
    Key:string
}){
    const image = new DeleteObjectCommand({
        Bucket,
        Key
    })
   return await this.client.send(image)
}

async createPreSignedUrl({
        Bucket = env.AWS_BUCKET_NAME,
        path="general",
        Expires = 60*2,
        contentType,
         originalname
    }:{
       
        Bucket?:string,
        path?:string,
        contentType?:string
        Expires?:number
        originalname:string
        
    })
    {
       const key = `socialMedia/${path}/${Math.round(Math.random()*100000)}-${originalname}`
       const command = new PutObjectCommand({
        Bucket,
        Key:key,
        ContentType:contentType
       })
       const url = await getSignedUrl(this.client,command,{expiresIn:Expires})
         return url
    }


}


export const s3Service = new S3Service()


import  multer from "multer"
import{multerEnum} from "../enums/multer.enum"
import { Request } from "express"
import {tmpdir} from "os"
console.log(tmpdir())


export const upload = ({storagekey=multerEnum.DiskStorage}:{storagekey?:multerEnum})=>{
    const storage = storagekey == multerEnum.MemoryStorage ? multer.memoryStorage(): multer.diskStorage({
        destination: (req,file,cb)=>{
            cb(null,tmpdir())
        },
        filename:(req,file,cb)=>{
            let uniqueName = `${Date.now()}-${file.originalname}`
            cb(null,uniqueName)
        }       
    }) 
    
    const fileFilter = (req:Request,file:Express.Multer.File,cb:multer.FileFilterCallback)=>{
        if(file.mimetype == "image/jpeg" || file.mimetype == "image/png" || file.mimetype == "image/jpg"){
            cb(null,true)
        }else{
            cb(null,false)
        }
        
    }
    return multer({storage,fileFilter})
}

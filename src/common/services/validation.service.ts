import { ZodType } from "zod"
import type { NextFunction, Request, Response } from "express"
import { ZodError } from "zod"
import { BadRequestException } from "../exeptions/error.exeption"

type validathionkey = keyof Request
type validationschama = Partial<Record<validathionkey,ZodType>>

export const validation =(schema:validationschama)=>{
    return ((req:Request,res:Response,next:NextFunction)=>{
        let validationError :{key:validathionkey,issue:ZodError["issues"]}[]=[]
    for(const key of Object.keys(schema) as validathionkey[]){
        if(!schema[key]){
            continue
        }
        const value = schema[key].safeParse(req[key])
        if(!value.success){
         validationError.push({key,issue:value.error.issues})
        }
    }
    if(validationError.length >0){
        throw new BadRequestException("validation error",validationError)     
    }
    next()
    })
}

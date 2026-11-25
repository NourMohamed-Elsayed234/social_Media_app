import type{ Response } from "express";


export interface Iresponse{
    res:Response,
    message?:string,
    status?:number,
    data?:any
}

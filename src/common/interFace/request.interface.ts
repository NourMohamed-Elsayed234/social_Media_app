import { Request } from "express";




export interface IReqest extends Request{
    userId?:string
}

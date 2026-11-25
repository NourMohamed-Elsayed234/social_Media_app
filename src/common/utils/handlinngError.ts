import { Request ,Response,NextFunction} from "express";

import{IError} from "../interFace/error.interface"


export const globalErrorHandling=(err:IError, req:Request, res:Response, next:NextFunction) => {
    // let stack = env.mode == "dev" ? err.stack : null;
    // res.status(err.cause?.status || 500).json({ message: err.message,extra: err.cause?.extra || null, stack });
    const status = err.status || 500
    const cause = err.cause
    res.status(status).json({message:err.message,cause:err.cause,stack:err.stack})
}

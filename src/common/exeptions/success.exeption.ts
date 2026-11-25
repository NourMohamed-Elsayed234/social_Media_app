import{Iresponse} from "../interFace/response.Interface"

export const successResponse =({res,message="done",status=200,data}:Iresponse):void=>{
    res.status(status).json({message,data})
}



import z, { number } from "zod"

export const sighUpSchema={
    body:z.object({
        name:z.string(),
        email:z.string().email(),
        password:z.string().min(10),
        confirmPassword:z.string().min(6),
        age:z.number().min(12).max(50).optional(),
        phone:z.string()
    }).superRefine((data,ctx)=>{
        if(data.password != data.confirmPassword){
            ctx.addIssue({
                code:"custom",
                message:"password and confirmPassword is not match",
                path:["confirmPassword"]
            })
        }

})

}
export const loginSchema={
    body:z.object({    
        email:z.string().email(),
        password:z.string().min(10),
        FCM:z.string().optional()
        
    })
        }

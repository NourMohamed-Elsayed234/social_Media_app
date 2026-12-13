import { z } from "zod";
import { sighUpSchema } from "../auth/auth.validation";
import { UserSchema } from "../user/user.validation";
import{ loginSchema } from "../auth/auth.validation";
// export interface loginDto {
//     name:string,
//     email:string,
//     password:string
//     confirmPassword:string
// }

export type sighUpDto = z.infer<typeof sighUpSchema.body>
export type userDto = z.infer< typeof UserSchema.body>
export type loginDto = z.infer<typeof loginSchema.body>

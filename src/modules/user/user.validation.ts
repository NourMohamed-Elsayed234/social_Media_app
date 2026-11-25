
import z, { number } from "zod"

export const UserSchema={
    body:z.object({
    name: z.string().min(2).max(50).optional(),
    bio: z.string().max(200).optional(),
    avatar: z.string().url().optional()
    }).strict()
 }

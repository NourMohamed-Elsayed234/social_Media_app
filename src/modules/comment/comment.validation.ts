import z from "zod"

export const commentSchema={
    body:z.object({
    comment: z.string().min(2).max(50),
    }).strict()
    }

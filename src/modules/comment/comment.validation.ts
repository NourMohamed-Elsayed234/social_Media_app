import z from "zod"

export const commentSchema={
    body:z.object({
    content: z.string().min(2).max(500),
    parentCommentId: z.string().optional()
    }).strict()
    }

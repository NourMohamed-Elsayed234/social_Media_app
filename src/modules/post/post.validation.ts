import z from "zod"

export const postSchema={
    body:z.object({
    title: z.string().min(2).max(50),
    content: z.string().max(200).min(1),
    image: z.string().url().optional(),
    }).strict()
    }
 
export const updatePostSchema = {
    body: z.object({
        title: z.string().min(1).optional(),
        content: z.string().min(1).optional(),
    }).strict(),
};

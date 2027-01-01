import z from "zod"
import { PostprivacyEnum, PostStatusEnum } from "../../common/enums/post.enum";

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


export const createPost =z.object({
    title: z.string().min(1),
    content: z.string().min(1),
    status: z.enum(PostStatusEnum).optional(),
    privacy: z.enum(PostprivacyEnum).optional(),
    blockComment: z.boolean().optional(),
    hideReactions: z.boolean().optional(),
    hideShare: z.boolean().optional(),
    }).strict()

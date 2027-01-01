import z from "zod";
import { postSchema } from "../post/post.validation";




export type createPostDto = z.infer<typeof postSchema.body>

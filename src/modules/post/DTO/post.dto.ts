import z from "zod";
import {  createPost, list, react, updatePost,  } from '../post.validation';


export type CreatePostDTO = z.infer<ReturnType<typeof createPost>>
export type UpdatePostDTO = z.infer<ReturnType<typeof updatePost>>
export type ListPostDTO = z.infer<ReturnType<typeof list>>
export type ReactDTO = z.infer<ReturnType<typeof react>>

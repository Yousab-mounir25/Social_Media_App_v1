import z from "zod";
import {  createPost,  } from '../post.validation';


export type CreatePostDTO = z.infer<ReturnType<typeof createPost>>

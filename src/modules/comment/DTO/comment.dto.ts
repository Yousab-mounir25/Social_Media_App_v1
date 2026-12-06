import z from "zod";
import {  createComment, createReply, list, react, updateComment,} from '../comment.validation';


export type CreateCommentDTO = z.infer<ReturnType<typeof createComment>>
export type CreateReplyDTO = z.infer<ReturnType<typeof createReply>>
export type UpdateCommentDTO = z.infer<ReturnType<typeof updateComment>>
export type ListCommentDTO = z.infer<ReturnType<typeof list>>
export type ReactDTO = z.infer<ReturnType<typeof react>>

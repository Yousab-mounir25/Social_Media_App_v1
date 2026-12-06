import mongoose from "mongoose";
import { AccountStatusEnum, GenderEnum, ProviderEnum, RoleEnum } from "../enum/user.enum.js";
import { IUser } from "./user.interface.js";
import { PrivacyEnum, ReactionEnum } from "../enum/post.enum.js";
import { IPost, IReaction } from "./post.interface.js";



export interface IComment {
        folderId:String,
        content:string,
        attachments:string[],
        mentions?:mongoose.Types.ObjectId[] | IUser[],
        reactions?:IReaction[],
        createdBy:mongoose.Types.ObjectId | IUser,
        postId:mongoose.Types.ObjectId | IPost,    // reference to the post
        commentId:mongoose.Types.ObjectId | IComment,    // reply
        createdAt?:Date,
        updatedAt?:Date
}

import mongoose from "mongoose";
import { AccountStatusEnum, GenderEnum, ProviderEnum, RoleEnum } from "../enum/user.enum.js";
import { IUser } from "./user.interface.js";
import { PrivacyEnum, ReactionEnum } from "../enum/post.enum.js";



export interface IPost {
        folderId:String,
        content:string,
        attachments:string[],
        mentions?:mongoose.Types.ObjectId[] | IUser[],
        reactions?:IReaction[],
        privacy:PrivacyEnum,
        sharedBy:mongoose.Types.ObjectId[] | IUser[],
        allowShare:Boolean,
        createdBy:mongoose.Types.ObjectId | IUser,
        createdAt?:Date,
        updatedAt?:Date
}
export interface IReaction {
       createdBy:mongoose.Types.ObjectId | IUser
        createdAt?:Date,
        updatedAt?:Date,
        reactions:ReactionEnum
}
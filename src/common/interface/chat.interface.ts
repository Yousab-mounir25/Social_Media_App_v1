import mongoose from "mongoose";
import { IUser } from "./user.interface.js";
import { ChatTypeEnum } from "../enum/chat.enum.js";
import { IReaction } from "./post.interface.js";




export interface IChat {
        participants:mongoose.Types.ObjectId[] | IUser[],
        createdBy:mongoose.Types.ObjectId | IUser,
        //messages
       //if group
       type:ChatTypeEnum
       groupName?:string,
       groupImage?:string,
        createdAt?:Date,
        updatedAt?:Date
}
export interface IChatMessage {

        content:string,
        attachments:string[],

        chatId:mongoose.Types.ObjectId | IChat,
        messageId?:mongoose.Types.ObjectId[] | IChatMessage,

        mentions?:mongoose.Types.ObjectId[] | IUser[],
        reactions?:IReaction[],
        createdBy:mongoose.Types.ObjectId | IUser,
        seenBy?:{at:Date , by:mongoose.Types.ObjectId | IUser}[]
  
        createdAt?:Date,
        updatedAt?:Date
}


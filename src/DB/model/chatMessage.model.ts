import mongoose, { HydratedDocument, mongo } from "mongoose";
import {  IChatMessage } from "../../common/interface/chat.interface.js";
import { ChatTypeEnum } from "../../common/enum/chat.enum.js";
import { reactionSchema } from "./post.model.js";


const chatMessageSchema = new mongoose.Schema <IChatMessage>(
  {
    chatId:{type:mongoose.Types.ObjectId  , ref:"Chat" , required:true},
    messageId:{type:mongoose.Types.ObjectId  , ref:"ChatMessage" },
    mentions:[{type:mongoose.Types.ObjectId , ref:"User"}],
    attachments:[String],
    content:{type:String , minlength:2 , maxlength:50000 , required:function(this:IChatMessage){return !this.attachments?.length}},
    createdBy:{type:mongoose.Types.ObjectId  , ref:"User" , required:true},
    reactions:[reactionSchema],
    seenBy:[{
      at:{type:Date , required:true} ,
      by:{type:mongoose.Types.ObjectId , ref:"User" , required:true}}]
    

  },
  {
    timestamps: true,
    // collection:lw 3ayez a3'ayar el esm
    strict: false,
    validateBeforeSave: true, 
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    optimisticConcurrency: true,
  },
);

chatMessageSchema.virtual("replies" , {
  localField:"_id",
  foreignField:"messageId",
  ref:"ChatMessage",
})



export const chatMessageModel = mongoose.models.ChatMessage || mongoose.model<IChatMessage>("ChatMessage" , chatMessageSchema)
export type HChatMessage = HydratedDocument<IChatMessage>
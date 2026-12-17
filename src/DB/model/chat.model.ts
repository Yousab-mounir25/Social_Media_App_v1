import mongoose, { HydratedDocument, mongo } from "mongoose";
import { reactionSchema } from "./post.model.js";
import { IChat } from "../../common/interface/chat.interface.js";
import { ChatTypeEnum } from "../../common/enum/chat.enum.js";


const chatSchema = new mongoose.Schema <IChat>(
  {
    participants:[{type:mongoose.Types.ObjectId  , ref:"User" , required:true}],
    type:{type:Number , enum:ChatTypeEnum , default:ChatTypeEnum.INDIVIDUAL},
    groupImage:{type:String},
    groupName:{type:String , required:function(this:IChat){ return this.type == ChatTypeEnum.GROUP  }},
    createdBy:{type:mongoose.Types.ObjectId  , ref:"User" , required:true}
    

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

chatSchema.virtual("messages" , {
  localField:"_id",
  foreignField:"chatId",
  ref:"ChatMessage",
})




export const chatModel = mongoose.models.Chat || mongoose.model<IChat>("Chat" , chatSchema)
export type HChat = HydratedDocument<IChat>
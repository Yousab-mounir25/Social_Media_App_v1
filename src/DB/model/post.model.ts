import mongoose, { HydratedDocument, mongo } from "mongoose";
import { IUser } from "../../common/interface/user.interface.js";
import { IPost, IReaction } from "../../common/interface/post.interface.js";
import { PrivacyEnum, ReactionEnum } from "../../common/enum/post.enum.js";


export const reactionSchema = new mongoose.Schema <IReaction>(
  {
    createdBy:{type:mongoose.Types.ObjectId  , ref:"User" , required:true},
    reactions:{type:Number , enum:ReactionEnum , },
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

const postSchema = new mongoose.Schema <IPost>(
  {
    folderId:{type:String ,required:true},
    sharedBy:[{type:mongoose.Types.ObjectId , ref:"User"}],
    mentions:[{type:mongoose.Types.ObjectId , ref:"User"}],
    allowShare:{type:Boolean , default:true},
    attachments:[String],
    content:{type:String ,min:5 , max:500000, required:function(this){return !this.attachments?.length}},
    createdBy:{type:mongoose.Types.ObjectId  , ref:"User" , required:true},
    reactions:[reactionSchema],
    privacy:{type:Number , enum:PrivacyEnum , default:PrivacyEnum.PUBLIC}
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


postSchema.virtual("comments" , {
  localField:"_id",
  foreignField:"postId",
  ref:"Comment",
  justOne:true
})


export const PostModel = mongoose.models.Post || mongoose.model<IPost>("Post" , postSchema)
export type HPost = HydratedDocument<IPost>
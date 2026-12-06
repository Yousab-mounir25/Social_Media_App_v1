import mongoose, { HydratedDocument, mongo } from "mongoose";
import { IComment } from "../../common/interface/comment.interface.js";
import { reactionSchema } from "./post.model.js";


const commentSchema = new mongoose.Schema <IComment>(
  {
    folderId:{type:String ,required:true},
    mentions:[{type:mongoose.Types.ObjectId , ref:"User"}],
    attachments:[String],
    content:{type:String ,min:5 , max:50000 ,  required:function(this){return !this.attachments?.length}},
    createdBy:{type:mongoose.Types.ObjectId  , ref:"User" , required:true},
    reactions:[reactionSchema],
    postId:{type:mongoose.Types.ObjectId , ref:"Post" , required:true},
    commentId:{type:mongoose.Types.ObjectId , ref:"Comment" },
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


commentSchema.virtual("replies" , {
  localField:"_id",
  foreignField:"commentId",
  ref:"Comment",
  justOne:true
})


export const CommentModel = mongoose.models.Comment || mongoose.model<IComment>("Comment" , commentSchema)
export type HComment = HydratedDocument<IComment>
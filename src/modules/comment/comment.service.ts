import { cacheService, CacheService } from "../../common/services/cache.services.js";
import { UserRepository } from "../../common/repository/user.repository.js";
import { FriendRequestRepository } from "../../common/repository/friendRequest.repository.js";
import { PostRepository } from "../../common/repository/post.repository.js";
import { HUser } from "../../DB/model/user.model.js";
import { IPost } from "../../common/interface/post.interface.js";
import { BadRequestException, NotFoundException } from "../../common/exception/domain.exception.js";
import fi from "zod/v4/locales/fi.js";
import { randomUUID } from "node:crypto";
import { toObjectId } from "../../common/utils/objectId.js";
import fs from "node:fs";
import { IPaginate } from "../../common/interface/paginate.interface.js";
import { PrivacyEnum } from "../../common/enum/post.enum.js";
import { CommentRepository } from "../../common/repository/comment.repository.js";
import { IComment } from "../../common/interface/comment.interface.js";
import { CreateCommentDTO, CreateReplyDTO, ListCommentDTO, ReactDTO, UpdateCommentDTO } from "./DTO/comment.dto.js";
import postService, { PostService } from "../post/post.service.js";



export class CommentService {
    private readonly cacheService:CacheService
    private readonly postService : PostService  
    private readonly userRepository : UserRepository
    private readonly CommentRepository : CommentRepository
    constructor(){
        this.cacheService = cacheService
        this.postService = postService
        this.userRepository = new UserRepository()
        this.CommentRepository = new CommentRepository()
    }

//create Comment
   async create({postId ,   content , mentions}:CreateCommentDTO['body'] , user:HUser , files:Express.Multer.File[]=[]):Promise<IComment>{

    //check if post exists
    const post = await this.postService.getPost(postId, user)
 
    let attachments:string[ ] = []
    const folderId = randomUUID()
    if(mentions?.length && (await this.userRepository.find({filter:{_id:{$in:mentions}}})).length != mentions.length){
      throw new NotFoundException("some of mentioned accounts not exist")
    }
    if(files?.length){
      //attachments = await this.cloudService.uploadAssets({files , customPath:"Comment/${folderId}" })

      // i want to make this but using local storage using multer so i will just use the path of the file in the disk
      attachments = files.map(file=>file.path)

      

    }
     const Comment = await this.CommentRepository.createOne({
      data:{
        postId,
        folderId,
        content,
        attachments,
        createdBy:user._id,
        mentions
      }
    })
    return Comment.toJSON()
   }


   /// create reply
   async reply({ commentId, postId ,   content , mentions}:CreateReplyDTO['body'] , user:HUser , files:Express.Multer.File[]=[]):Promise<IComment>{
    //check commnet exist
    const parentComment = await this.CommentRepository.findOne({
      filter:{
        _id:commentId
      },
      options:{
        populate:[{path:"postId" , match:{...this.postService.getPrivacy(user)}}]
      }
    })

    if(!parentComment?.postId){
      throw new   NotFoundException("Fail to find the matching comment")
    }

    let attachments:string[ ] = []
    const folderId = randomUUID()
    if(mentions?.length && (await this.userRepository.find({filter:{_id:{$in:mentions}}})).length != mentions.length){
      throw new NotFoundException("some of mentioned accounts not exist")
    }
    if(files?.length){
      //attachments = await this.cloudService.uploadAssets({files , customPath:"Comment/${folderId}" })

      // i want to make this but using local storage using multer so i will just use the path of the file in the disk
      attachments = files.map(file=>file.path)

    }
     const Comment = await this.CommentRepository.createOne({
      data:{
        postId,
        commentId,
        folderId,
        content,
        attachments,
        createdBy:user._id,
        mentions
      }
    })
    return Comment.toJSON()
   }


   //update Comment
  //  async update({commentId}:UpdateCommentDTO['params'],{removeAttachments=[] , removeMentions=[],allowShare,privacy , content , mentions=[]}:UpdateCommentDTO['body'] , user:HUser , files:Express.Multer.File[]=[]):Promise<IComment>{
  //    if(mentions?.length && (await this.userRepository.find({filter:{_id:{$in:mentions}}})).length != mentions.length){
  //     throw new NotFoundException("some of mentioned accounts not exist")
  //   }
     
  //   const Comment = await this.CommentRepository.findOne({
  //     filter:{_id:commentId , createdBy:user._id}
  //   })

  //   if(!Comment){
  //     throw new NotFoundException("invalid post id")
  //   }

  //   // now check if the user delete the content or remove the attachments and the post will be empty so i will throw an error
  //   removeAttachments = removeAttachments.filter(ele => post.attachments.includes(ele)) // check asln el files eli hwa hayemsa7ha di kanet mawgoda fe3ln wla la
  //   const postAttachments = post.attachments.length + files?.length  - removeAttachments?.length // to get the final length of the attachments 
  //   if(postAttachments > 3) {
  //     throw new BadRequestException("you cant hold more than 3 files")
  //   }
  //   const postContent = content?? post.content
  //   if(!postContent?.length && postAttachments < 1) {
  //     throw new BadRequestException("Post cannot be empty")
  //   }

  //   let newAttachments:string []= []
  //   if(files?.length){
  //     newAttachments = files.map(file=>file.path)
  //   }

  //   const updatedPost = await this.CommentRepository.findOneAndUpdate({
  //     filter:{_id:commentId ,
  //        createdBy:user._id,
  //        $expr:{  /// ---> to prevent race condition
  //         $lte:[
  //           {
  //             $size:{
  //               $setUnion:[
  //               { //first stage
  //                 $setDifference:[
  //                   "$attachments",
  //                   removeAttachments // emsek el metions w delete mnha el removementions el awal
  //                 ]
  //               },
  //               newAttachments
  //             ]
  //             }
  //           },
  //           3
  //         ] // dont exceed 3 files
  //        }
  //       },
  //     update:[ // aggreagation pipeline
  //       {
  //         $set:{
  //           content:postContent,
  //           mentions:{
  //             $setUnion:[
  //               { //first stage
  //                 $setDifference:[
  //                   "$mentions",
  //                   removeMentions.map(ele => toObjectId(ele))  // emsek el metions w delete mnha el removementions el awal
  //                 ]
  //               },
  //               mentions.map(ele => toObjectId(ele))
               
  //             ]
  //           },
  //           attachments:{
  //             $setUnion:[
  //               { //first stage
  //                 $setDifference:[
  //                   "$attachments",
  //                   removeAttachments // emsek el metions w delete mnha el removementions el awal
  //                 ]
  //               },
  //               newAttachments
  //             ]
  //           },
  //         }
          
  //       }
  //     ]
      
      

  //   })

  //   if(!updatedPost){
  //     //delete any files uploaded in the disk if the post is not updated
  //     if(newAttachments?.length){
  //       for(const file of newAttachments){
  //         try{
  //           await fs.promises.unlink(file)
  //         } catch (error) {
  //           console.error("Error deleting file:", error);
  //         }
  //       }
  //     }
  //     throw new NotFoundException("invalid Post")
  //   }

  //   if(removeAttachments?.length){
  //     for(const file of removeAttachments){
  //       try{
  //         await fs.promises.unlink(file)
  //       } catch (error) {
  //         console.error("Error deleting file:", error);
  //       }
  //     }
  //   }

  //   return updatedPost
  //  }


   //handle reaction using aggregation pipeline to prevent racing condition

  //  async react(user:HUser , {commentId}:ReactDTO['params'] , {reaction}:ReactDTO['body'] ):Promise<IComment>{
  //   const post = await this.CommentRepository.findOneAndUpdate({
  //     filter:{
  //       _id:commentId,
  //       ...this.getPrivacy(user),
  //     },
  //     update:[
  //       {
  //         $set:{
  //           reactions:{
  //             $let:{
  //               vars:{
  //                 userReactions:{
  //                   $filter:{  /// ---> return empty array or array with length
  //                     input:'$reactions',
  //                     as:'item',
  //                     cond:{$eq:["$$item.createdBy" , user._id]} // findone post  , for loop on ractions , till i find reaction on thispost
  //                   }
  //                 } // [] or [{}]
  //               },
  //               in:{
  //                 $cond:[  // if/else condition
  //                   {$gt:[{$size:"$$userReactions"} , 0]}, // then user has a reaction before ---> if true then check , if not --> add reaction
  //                   //if true
  //                   {
  //                     $cond:[
  //                       {$eq:[{$first:"$$userReactions.reaction"} , reaction]}, // if same reaction --> delete , else ---> check

  //                       {
  //                         $filter:{
  //                           input:"$reactions",
  //                           as:"item",
  //                           cond:{$ne : ["$$item.createdBy" , user._id]  }   // remove reaction
  //                         }
  //                       },

  //                       {  // change reaction
  //                         $map:{
  //                           input:"$reactions",
  //                           as:"item",
  //                           in:{
  //                             $cond:[  
  //                               {$eq:["$$item.createdBy" , user._id]},
  //                               {
  //                                 $mergeObjects:[
  //                                   "$$item",
  //                                   {
  //                                     reaction,
  //                                     updatedAt:"$$NOW"
  //                                   }
  //                                 ]
  //                               },
  //                               "$$item"
  //                             ]
  //                           }
  //                         }
  //                       }

  //                     ]
  //                   },

  //                   //if you dont have reaction
  //                   {
  //                     $concatArrays:[
  //                       "$reactions",
  //                       [
  //                         {
  //                           createdBy:user._id,
  //                           reaction,
  //                           updatedAt:"$$NOW",
  //                           createdAt:"$$NOW"
  //                         }
  //                       ]
  //                     ]
  //                   }
  //                 ]
  //               }

  //             }
  //           }
  //         }
  //       }
  //     ]
  //   })

  //   //if post not found
  //   if(!post){
  //     throw new NotFoundException("fail to find this post")
  //   }

  //   return post
  //  }


}
export const commentService =  new CommentService()
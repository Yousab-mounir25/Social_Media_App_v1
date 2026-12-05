import { cacheService, CacheService } from "../../common/services/cache.services.js";
import { UserRepository } from "../../common/repository/user.repository.js";
import { FriendRequestRepository } from "../../common/repository/friendRequest.repository.js";
import { PostRepository } from "../../common/repository/post.repository.js";
import { CreatePostDTO, ListPostDTO, ReactDTO, UpdatePostDTO } from "./DTO/post.dto.js";
import { HUser } from "../../DB/model/user.model.js";
import { IPost } from "../../common/interface/post.interface.js";
import { BadRequestException, NotFoundException } from "../../common/exception/domain.exception.js";
import fi from "zod/v4/locales/fi.js";
import { randomUUID } from "node:crypto";
import { toObjectId } from "../../common/utils/objectId.js";
import fs from "node:fs";
import { IPaginate } from "../../common/interface/paginate.interface.js";
import { PrivacyEnum } from "../../common/enum/post.enum.js";



export class PostService {
    private readonly cacheService:CacheService
    private readonly friendRequest : FriendRequestRepository  
    private readonly userRepository : UserRepository
    private readonly postRepository : PostRepository
    constructor(){
        this.cacheService = cacheService
        this.friendRequest = new FriendRequestRepository()
        this.userRepository = new UserRepository()
        this.postRepository = new PostRepository()
    }

//create post
   async create({allowShare,privacy , content , mentions}:CreatePostDTO['body'] , user:HUser , files:Express.Multer.File[]=[]):Promise<IPost>{
    let attachments:string[ ] = []
    const folderId = randomUUID()
    if(mentions?.length && (await this.userRepository.find({filter:{_id:{$in:mentions}}})).length != mentions.length){
      throw new NotFoundException("some of mentioned accounts not exist")
    }
    if(files?.length){
      //attachments = await this.cloudService.uploadAssets({files , customPath:"Post/${folderId}" })

      // i want to make this but using local storage using multer so i will just use the path of the file in the disk
      attachments = files.map(file=>file.path)

      

    }
     const post = await this.postRepository.createOne({
      data:{
        folderId,
        content,
        attachments,
        allowShare,
        createdBy:user._id,
        privacy,
        mentions
      }
    })
    return post
   }


   //update post
   async update({postId}:UpdatePostDTO['params'],{removeAttachments=[] , removeMentions=[],allowShare,privacy , content , mentions=[]}:UpdatePostDTO['body'] , user:HUser , files:Express.Multer.File[]=[]):Promise<IPost>{
     if(mentions?.length && (await this.userRepository.find({filter:{_id:{$in:mentions}}})).length != mentions.length){
      throw new NotFoundException("some of mentioned accounts not exist")
    }
     
    const post = await this.postRepository.findOne({
      filter:{_id:postId , createdBy:user._id}
    })

    if(!post){
      throw new NotFoundException("invalid post id")
    }

    // now check if the user delete the content or remove the attachments and the post will be empty so i will throw an error
    removeAttachments = removeAttachments.filter(ele => post.attachments.includes(ele)) // check asln el files eli hwa hayemsa7ha di kanet mawgoda fe3ln wla la
    const postAttachments = post.attachments.length + files?.length  - removeAttachments?.length // to get the final length of the attachments 
    if(postAttachments > 3) {
      throw new BadRequestException("you cant hold more than 3 files")
    }
    const postContent = content?? post.content
    if(!postContent?.length && postAttachments < 1) {
      throw new BadRequestException("Post cannot be empty")
    }

    let newAttachments:string []= []
    if(files?.length){
      newAttachments = files.map(file=>file.path)
    }

    const updatedPost = await this.postRepository.findOneAndUpdate({
      filter:{_id:postId ,
         createdBy:user._id,
         $expr:{  /// ---> to prevent race condition
          $lte:[
            {
              $size:{
                $setUnion:[
                { //first stage
                  $setDifference:[
                    "$attachments",
                    removeAttachments // emsek el metions w delete mnha el removementions el awal
                  ]
                },
                newAttachments
              ]
              }
            },
            3
          ] // dont exceed 3 files
         }
        },
      update:[ // aggreagation pipeline
        {
          $set:{
            content:postContent,
            allowShare:allowShare ?? post.allowShare,
            privacy:privacy ?? post.privacy,
            mentions:{
              $setUnion:[
                { //first stage
                  $setDifference:[
                    "$mentions",
                    removeMentions.map(ele => toObjectId(ele))  // emsek el metions w delete mnha el removementions el awal
                  ]
                },
                mentions.map(ele => toObjectId(ele))
               
              ]
            },
            attachments:{
              $setUnion:[
                { //first stage
                  $setDifference:[
                    "$attachments",
                    removeAttachments // emsek el metions w delete mnha el removementions el awal
                  ]
                },
                newAttachments
              ]
            },
          }
          
        }
      ]
      
      

    })

    if(!updatedPost){
      //delete any files uploaded in the disk if the post is not updated
      if(newAttachments?.length){
        for(const file of newAttachments){
          try{
            await fs.promises.unlink(file)
          } catch (error) {
            console.error("Error deleting file:", error);
          }
        }
      }
      throw new NotFoundException("invalid Post")
    }

    if(removeAttachments?.length){
      for(const file of removeAttachments){
        try{
          await fs.promises.unlink(file)
        } catch (error) {
          console.error("Error deleting file:", error);
        }
      }
    }

    return updatedPost
   }



   //get posts
   private getPrivacy(user:HUser){
    return {
       $or:[
          {privacy:PrivacyEnum.PUBLIC},
          {privacy:PrivacyEnum.ONLY_ME , createdBy:user._id},
          {privacy:PrivacyEnum.FRIENDS , createdBy:{$in:[user._id , ...user.friends]}},
        ]
    }
   }
   async list(user:HUser , {limit  , page , search}:ListPostDTO['query']):Promise<IPaginate<IPost>>{
    return await this.postRepository.paginate({
      filter:{
       ...this.getPrivacy(user)
      },
      limit,
      page
    })
   }


   //add reaction
   async react(user:HUser , {postId}:ReactDTO['params'] , {reaction}:ReactDTO['body'] ):Promise<IPost>{
    const post = await this.postRepository.findOneAndUpdate({
      filter:{
        _id:postId,
        ...this.getPrivacy(user)
      },
      update:{
        $addToSet:{
          reaction:{createdBy:user._id , reaction}
        }
      }
    })

    if(!post){
      throw new NotFoundException("fail to find this post")
    }

    return post
   }


   //remove reaction
   async removeReact(user:HUser , {postId}:ReactDTO['params'] , {reaction}:ReactDTO['body'] ):Promise<IPost>{
    const post = await this.postRepository.findOneAndUpdate({
      filter:{
        _id:postId,
        ...this.getPrivacy(user)
      },
      update:{
        $addToSet:{
          reaction:{createdBy:user._id , reaction}
        }
      }
    })

    if(!post){
      throw new NotFoundException("fail to find this post")
    }

    return post
   }
   

}
export default new PostService()
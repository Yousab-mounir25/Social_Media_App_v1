import { cacheService, CacheService } from "../../common/services/cache.services.js";
import { UserRepository } from "../../common/repository/user.repository.js";
import { FriendRequestRepository } from "../../common/repository/friendRequest.repository.js";
import { PostRepository } from "../../common/repository/post.repository.js";
import { CreatePostDTO } from "./DTO/post.dto.js";
import { HUser } from "../../DB/model/user.model.js";
import { IPost } from "../../common/interface/post.interface.js";
import { NotFoundException } from "../../common/exception/domain.exception.js";
import fi from "zod/v4/locales/fi.js";
import { randomUUID } from "node:crypto";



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


   async create({allowShare,privacy , content , mentions}:CreatePostDTO['body'] , user:HUser , files:Express.Multer.File[]):Promise<IPost>{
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

   

}
export default new PostService()
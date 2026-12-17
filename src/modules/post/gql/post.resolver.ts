import { log } from "node:console"
import { bearerAuth, GQLAuthorization } from "../../../middleware/authentication.middleware.js"
import postService, { PostService } from "../post.service.js"
import { getGQLAuthenticationCredentials, GQLAuthentication } from "../../../common/utils/gqlAuth.js"
import { RoleEnum } from "../../../common/enum/user.enum.js"
import * as validators from '../post.validation.js'
import { GQLValidation } from "../../../middleware/validation.middleware.js"
import { ReactionEnum } from "../../../common/enum/post.enum.js"



export class PostResolver{
    private postService :PostService
    constructor(){
        this.postService = postService
    }

    getPost = async(parent:unknown , args:{postId:string} , ctx:any)=>{
        const validationResult =await GQLValidation<{postId:string}>(validators.getPost , args , ctx )        
        const {user,payload} = await getGQLAuthenticationCredentials(ctx) 
        await GQLAuthorization(RoleEnum.USER , user)
        return await this.postService.getPost(validationResult.postId , user)
    }

    reactOnPost = async(parent:unknown , {postId,reaction}:{postId:string  ,reaction:ReactionEnum} , ctx:any)=>{
        const validationResult =await GQLValidation< {postId:string , reaction:ReactionEnum} >(validators.reactOnPost , {postId , reaction} , ctx )        
        const {user,payload} = await getGQLAuthenticationCredentials(ctx) 
        await GQLAuthorization(RoleEnum.USER , user)
        return await this.postService.react(user , {postId:validationResult.postId} , {reaction:validationResult.reaction} )
    }
}


export const postResolver  = new PostResolver()
import { postResolver } from "./post.resolver.js"
import * as postGQLTypes from './post.types.gql.js'
import * as postGQLArgs from './post.args.gql.js'


export class PostGraphQlSchema{
    constructor(){}

    registerQuery(){
        return{
            getPost:{
                type:postGQLTypes.onePostType,
                args:postGQLArgs.getPost,
                resolve:postResolver.getPost
            }
        }
    }
    registerMutation(){
        return{
            reactOnPost:{
                type:postGQLTypes.onePostType,
                args:postGQLArgs.reactOnPost,
                resolve:postResolver.reactOnPost
            }
        }
    }


}

export const postGQLSchema = new  PostGraphQlSchema()
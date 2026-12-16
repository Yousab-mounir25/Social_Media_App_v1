import { GraphQLString } from "graphql";
import * as UserGQLTypes from './user.types.gql.js'
import * as UserGQLArgs from './user.args.gql.js'
import { userResolver } from "./user.resolver.js";
import userService, { UserService } from "../user.service.js";
export class UserGQLSchema{
    constructor(){
    }

    registerQuery(){
        return{
            sayHi:{
                type:UserGQLTypes.sayHiType,
                args:UserGQLArgs.sayHi,
                resolve:userResolver.welcome
            },
            profile:{
                type:UserGQLTypes.userType,
                resolve:userResolver.profile
            }
        }
    }


}


export const userGQLSchema = new UserGQLSchema()
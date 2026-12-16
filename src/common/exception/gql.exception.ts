import { error } from "node:console";
import { ApplicationException } from "./application.exception.js";
import { GraphQLError } from "graphql";


export const toGQLError = (error:ApplicationException)=>{
    throw new GraphQLError(error.message , {
        extensions:{
            status:error.status,
            stack:error.stack,
            cause:error.cause
        }
    })
}
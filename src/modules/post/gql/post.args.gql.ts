import { GraphQLID, GraphQLNonNull } from "graphql";
import { EmojiGQlEnum } from "./post.types.gql.js";


export const getPost = {
    postId:{type:new GraphQLNonNull(GraphQLID)}

}


export const reactOnPost = {
    postId :{type: new GraphQLNonNull(GraphQLID)},
    reactionsSchema:{type:new GraphQLNonNull(EmojiGQlEnum)}
}
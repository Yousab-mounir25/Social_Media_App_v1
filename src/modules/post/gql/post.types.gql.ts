import { GraphQLBoolean, GraphQLEnumType, GraphQLID, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { userType } from "../../user/index.js";
import { PrivacyEnum, ReactionEnum } from "../../../common/enum/post.enum.js";

export const PrivacyGQlEnum = new GraphQLEnumType({
    name:"PrivacyEnum",
    values:{
        PUBLIC:{value:PrivacyEnum.PUBLIC},
        ONLY_ME:{value:PrivacyEnum.ONLY_ME},
        FRIENDS:{value:PrivacyEnum.FRIENDS},
    }
})
export const EmojiGQlEnum = new GraphQLEnumType({
    name:"ReactionEnum",
    values:{
        HAPPY:{value:ReactionEnum.HAPPY},
        LIKE:{value:ReactionEnum.LIKE},
        LOVE:{value:ReactionEnum.LOVE},
        SAD:{value:ReactionEnum.SAD},
    }
})

export const oneReactionType = new GraphQLObjectType({
    name:"oneReactionResponse",
    fields:{
                _id:{type:new GraphQLNonNull(GraphQLID)},
                reactions:{type:new GraphQLNonNull(EmojiGQlEnum)},
                createdBy:{type:new GraphQLNonNull(userType)},
                createdAt:{type:GraphQLString},
                updatedAt:{type:GraphQLString}
    }
})



export const onePostType = new GraphQLObjectType({
    name:"onePostResponse",
    fields:{
                _id:{type:new GraphQLNonNull(GraphQLID)},
                folderId:{type:new GraphQLNonNull(GraphQLString)},
                content:{type:GraphQLString},
                attachments:{type:new GraphQLList(GraphQLString)},
                mentions:{type:new GraphQLList(userType)},
                reactions:{type:new GraphQLList(oneReactionType)},
                privacy:{type:new GraphQLNonNull(PrivacyGQlEnum)},
                sharedBy:{type:new GraphQLList(userType)},
                allowShare:{type:new GraphQLNonNull(GraphQLBoolean)},
                createdBy:{type:new GraphQLNonNull(userType)},
                createdAt:{type:GraphQLString},
                updatedAt:{type:GraphQLString}
    }
})







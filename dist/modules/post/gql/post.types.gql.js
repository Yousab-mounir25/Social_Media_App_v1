"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onePostType = exports.oneReactionType = exports.EmojiGQlEnum = exports.PrivacyGQlEnum = void 0;
const graphql_1 = require("graphql");
const index_js_1 = require("../../user/index.js");
const post_enum_js_1 = require("../../../common/enum/post.enum.js");
exports.PrivacyGQlEnum = new graphql_1.GraphQLEnumType({
    name: "PrivacyEnum",
    values: {
        PUBLIC: { value: post_enum_js_1.PrivacyEnum.PUBLIC },
        ONLY_ME: { value: post_enum_js_1.PrivacyEnum.ONLY_ME },
        FRIENDS: { value: post_enum_js_1.PrivacyEnum.FRIENDS },
    }
});
exports.EmojiGQlEnum = new graphql_1.GraphQLEnumType({
    name: "ReactionEnum",
    values: {
        HAPPY: { value: post_enum_js_1.ReactionEnum.HAPPY },
        LIKE: { value: post_enum_js_1.ReactionEnum.LIKE },
        LOVE: { value: post_enum_js_1.ReactionEnum.LOVE },
        SAD: { value: post_enum_js_1.ReactionEnum.SAD },
    }
});
exports.oneReactionType = new graphql_1.GraphQLObjectType({
    name: "oneReactionResponse",
    fields: {
        _id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
        reactions: { type: new graphql_1.GraphQLNonNull(exports.EmojiGQlEnum) },
        createdBy: { type: new graphql_1.GraphQLNonNull(index_js_1.userType) },
        createdAt: { type: graphql_1.GraphQLString },
        updatedAt: { type: graphql_1.GraphQLString }
    }
});
exports.onePostType = new graphql_1.GraphQLObjectType({
    name: "onePostResponse",
    fields: {
        _id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
        folderId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        content: { type: graphql_1.GraphQLString },
        attachments: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
        mentions: { type: new graphql_1.GraphQLList(index_js_1.userType) },
        reactions: { type: new graphql_1.GraphQLList(exports.oneReactionType) },
        privacy: { type: new graphql_1.GraphQLNonNull(exports.PrivacyGQlEnum) },
        sharedBy: { type: new graphql_1.GraphQLList(index_js_1.userType) },
        allowShare: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLBoolean) },
        createdBy: { type: new graphql_1.GraphQLNonNull(index_js_1.userType) },
        createdAt: { type: graphql_1.GraphQLString },
        updatedAt: { type: graphql_1.GraphQLString }
    }
});

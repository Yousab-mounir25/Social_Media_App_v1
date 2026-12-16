"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userType = exports.ProviderGQLEnum = exports.UserRoleGQLEnum = exports.GenderGQLEnum = exports.UserGQLAccountStatusEnum = exports.sayHiType = void 0;
const graphql_1 = require("graphql");
const user_enum_js_1 = require("../../../common/enum/user.enum.js");
exports.sayHiType = new graphql_1.GraphQLObjectType({
    name: "sayHiResponse",
    fields: {
        name: { type: graphql_1.GraphQLString }
    }
});
exports.UserGQLAccountStatusEnum = new graphql_1.GraphQLEnumType({
    name: "UserAccountStatusEnum",
    values: {
        ACTIVE: { value: user_enum_js_1.AccountStatusEnum.ACTIVE },
        ARCHIVE: { value: user_enum_js_1.AccountStatusEnum.ARCHIVE },
    }
});
exports.GenderGQLEnum = new graphql_1.GraphQLEnumType({
    name: "GenderEnum",
    values: {
        MALE: { value: user_enum_js_1.GenderEnum.MALE },
        FEMALE: { value: user_enum_js_1.GenderEnum.FEMALE },
    }
});
exports.UserRoleGQLEnum = new graphql_1.GraphQLEnumType({
    name: "UserEnum",
    values: {
        ADMIN: { value: user_enum_js_1.RoleEnum.ADMIN },
        USER: { value: user_enum_js_1.RoleEnum.USER },
    }
});
exports.ProviderGQLEnum = new graphql_1.GraphQLEnumType({
    name: "ProviderEnum",
    values: {
        GOOGLE: { value: user_enum_js_1.ProviderEnum.GOOGLE },
        SYSTEM: { value: user_enum_js_1.ProviderEnum.SYSTEM },
    }
});
exports.userType = new graphql_1.GraphQLObjectType({
    name: "oneUserType",
    fields: () => {
        return {
            _id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
            changeStatusAt: { type: graphql_1.GraphQLString },
            firstName: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
            lastName: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
            username: {
                type: graphql_1.GraphQLString,
                resolve: (parent) => {
                    return parent.gender == user_enum_js_1.GenderEnum.MALE ? `Hello Mr ${parent.firstName} ${parent.lastName}` : `Hello Mis ${parent.firstName} ${parent.lastName}`;
                }
            },
            email: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
            password: { type: graphql_1.GraphQLString },
            phone: { type: graphql_1.GraphQLString },
            DOB: { type: graphql_1.GraphQLString },
            confirmEmail: { type: graphql_1.GraphQLString },
            confirmPassword: { type: graphql_1.GraphQLString },
            image: { type: graphql_1.GraphQLString },
            coverImage: { type: new graphql_1.GraphQLList(graphql_1.GraphQLString) },
            changeCredentialsTime: { type: graphql_1.GraphQLString },
            createdAt: { type: graphql_1.GraphQLString },
            updatedAt: { type: graphql_1.GraphQLString },
            status: { type: new graphql_1.GraphQLNonNull(exports.UserGQLAccountStatusEnum) },
            role: { type: new graphql_1.GraphQLNonNull(exports.UserRoleGQLEnum) },
            gender: { type: new graphql_1.GraphQLNonNull(exports.GenderGQLEnum) },
            provider: { type: new graphql_1.GraphQLNonNull(exports.ProviderGQLEnum) },
            friends: { type: new graphql_1.GraphQLList(exports.userType) }
        };
    },
});

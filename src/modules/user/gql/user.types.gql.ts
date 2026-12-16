import { GraphQLEnumType, GraphQLID, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql"
import { AccountStatusEnum, GenderEnum, ProviderEnum, RoleEnum } from "../../../common/enum/user.enum.js"
import { IUser } from "../../../common/interface/user.interface.js"


export const sayHiType = new GraphQLObjectType({
    name:"sayHiResponse",
    fields:{
        name:{type:GraphQLString}
    }
})


export const UserGQLAccountStatusEnum = new GraphQLEnumType({
    name:"UserAccountStatusEnum",
    values:{
        ACTIVE:{value:AccountStatusEnum.ACTIVE},
        ARCHIVE:{value:AccountStatusEnum.ARCHIVE},
    }
})
export const GenderGQLEnum = new GraphQLEnumType({
    name:"GenderEnum",
    values:{
        MALE:{value:GenderEnum.MALE},
        FEMALE:{value:GenderEnum.FEMALE},
    }
})
export const UserRoleGQLEnum = new GraphQLEnumType({
    name:"UserEnum",
    values:{
        ADMIN:{value:RoleEnum.ADMIN},
        USER:{value:RoleEnum.USER},
    }
})
export const ProviderGQLEnum = new GraphQLEnumType({
    name:"ProviderEnum",
    values:{
        GOOGLE:{value:ProviderEnum.GOOGLE},
        SYSTEM:{value:ProviderEnum.SYSTEM},
    }
})

export const userType:GraphQLObjectType = new GraphQLObjectType({
    name:"oneUserType",
    fields:()=> {
        return {                                         // ====> Lazy Loading
        _id:{type:new GraphQLNonNull(GraphQLID)},
        changeStatusAt:{type:GraphQLString},
        firstName: {type:new GraphQLNonNull(GraphQLString)},
        lastName:  {type:new GraphQLNonNull(GraphQLString)},
        username: {
            type:GraphQLString,
            resolve:(parent:IUser)=>{
                return parent.gender == GenderEnum.MALE ? `Hello Mr ${parent.firstName} ${parent.lastName}` : `Hello Mis ${parent.firstName} ${parent.lastName}`
            }
        
        },
        email:{type:new GraphQLNonNull(GraphQLString)},
        password:{type:GraphQLString},
        phone: {type:GraphQLString},
        DOB: {type:GraphQLString},
        confirmEmail: {type:GraphQLString},
        confirmPassword: {type:GraphQLString},
        image:{type:GraphQLString},
        coverImage:{type:new GraphQLList(GraphQLString)},
        changeCredentialsTime:{type:GraphQLString},
        createdAt:{type:GraphQLString},
        updatedAt:{type:GraphQLString},
        status:{type:new GraphQLNonNull(UserGQLAccountStatusEnum)},
        role:{type:new GraphQLNonNull(UserRoleGQLEnum)},
        gender:{type:new GraphQLNonNull(GenderGQLEnum)},
        provider:{type:new GraphQLNonNull(ProviderGQLEnum)},
        friends:{type:new GraphQLList(userType)}


    }
    },
})
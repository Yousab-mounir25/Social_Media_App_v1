import { GraphQLBoolean, GraphQLEnumType, GraphQLNonNull, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { GenderEnum } from "../../common/enum/user.enum.js";
import { userGQLSchema } from "../user/index.js";
import { postGQLSchema } from "../post/index.js";



const query=new GraphQLObjectType({
        name:"Query",
        description:"betengan",
        fields:{
            ...userGQLSchema.registerQuery(),
            ...postGQLSchema.registerQuery(),
        }
    })
const mutaion=new GraphQLObjectType({
        name:"mutation",
        description:"betengan",
        fields:{
            ...postGQLSchema.registerMutation(),
        }
    })

export const schema = new GraphQLSchema({
  query,
  mutation:mutaion
})
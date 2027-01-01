
import { GraphQLEnumType, GraphQLInt, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { userEnum } from "../../common/enums/user.enum";
import { authgql } from "../auth/gql/auth.gql";
import { postgql } from "../post/gql/post.gql";


 const query= new GraphQLObjectType({
    name: "Query",
    description: "Root Query",
    fields: {
        ...authgql.regesterQuery(),
        ...postgql.registerQuery()
    },
  })
 const  mutation = new GraphQLObjectType({
    name: "mutation",
    description: "Root Mutation",
    fields:{
        ...authgql.regesterMutation(),
        ...postgql.registerMutation()
    },
  })


export const schema = new GraphQLSchema({query,mutation});

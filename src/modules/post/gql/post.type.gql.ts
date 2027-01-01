import { GraphQLBoolean, GraphQLID, GraphQLInt, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";



export const getOnePosttype =new  GraphQLObjectType({
    name:"getOnePost",
    fields:{
    _id:{type:new GraphQLNonNull(GraphQLID)},
     title:{type:new GraphQLNonNull(GraphQLString)},
    content:{ type: new GraphQLNonNull(GraphQLString) },
     userId:{ type: new GraphQLNonNull(GraphQLID)},
     attachments:{type:GraphQLString},
     mentions: { type: new GraphQLList(GraphQLID) },
     sharedPost: { type: GraphQLID },
     status:{type: GraphQLString},
     privacy:{type: GraphQLString},
     blockComment: { type: GraphQLBoolean },
    hideReactions: { type: GraphQLBoolean },
     hideShare: { type: GraphQLBoolean },
     commentsCount: { type: GraphQLInt },
    sharesCount: { type: GraphQLInt },
    createdAt:{type:GraphQLString},
    updatedAt:{type:GraphQLString}
    }
    
})

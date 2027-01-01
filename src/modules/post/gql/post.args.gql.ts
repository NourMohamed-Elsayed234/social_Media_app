import { GraphQLBoolean, GraphQLEnumType, GraphQLID, GraphQLInt, GraphQLString } from "graphql";
import { PostprivacyEnum, PostStatusEnum } from "../../../common/enums/post.enum";

export const createPostArgs ={
title:{type:GraphQLString},
content:{type:GraphQLString},
status:{type: new GraphQLEnumType({
    name:"postEnum",
    values:{
        draft:{value:PostStatusEnum.draft},
        published:{value:PostStatusEnum.published},
        archived:{value:PostStatusEnum.archived}
    }

})},
 
privacy:{type: new GraphQLEnumType({
    name:"privacyEnum",
    values:{
        public:{value:PostprivacyEnum.public},
        friends:{value:PostprivacyEnum.friends},
        private:{value:PostprivacyEnum.private}
    }

})},
blockComment:{type:GraphQLBoolean},
hideReactions:{type:GraphQLBoolean},
hideShare:{type:GraphQLBoolean},


}


"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPostArgs = void 0;
const graphql_1 = require("graphql");
const post_enum_1 = require("../../../common/enums/post.enum");
exports.createPostArgs = {
    title: { type: graphql_1.GraphQLString },
    content: { type: graphql_1.GraphQLString },
    status: { type: new graphql_1.GraphQLEnumType({
            name: "postEnum",
            values: {
                draft: { value: post_enum_1.PostStatusEnum.draft },
                published: { value: post_enum_1.PostStatusEnum.published },
                archived: { value: post_enum_1.PostStatusEnum.archived }
            }
        }) },
    privacy: { type: new graphql_1.GraphQLEnumType({
            name: "privacyEnum",
            values: {
                public: { value: post_enum_1.PostprivacyEnum.public },
                friends: { value: post_enum_1.PostprivacyEnum.friends },
                private: { value: post_enum_1.PostprivacyEnum.private }
            }
        }) },
    blockComment: { type: graphql_1.GraphQLBoolean },
    hideReactions: { type: graphql_1.GraphQLBoolean },
    hideShare: { type: graphql_1.GraphQLBoolean },
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOnePosttype = void 0;
const graphql_1 = require("graphql");
exports.getOnePosttype = new graphql_1.GraphQLObjectType({
    name: "getOnePost",
    fields: {
        _id: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
        title: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        content: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLString) },
        userId: { type: new graphql_1.GraphQLNonNull(graphql_1.GraphQLID) },
        attachments: { type: graphql_1.GraphQLString },
        mentions: { type: new graphql_1.GraphQLList(graphql_1.GraphQLID) },
        sharedPost: { type: graphql_1.GraphQLID },
        status: { type: graphql_1.GraphQLString },
        privacy: { type: graphql_1.GraphQLString },
        blockComment: { type: graphql_1.GraphQLBoolean },
        hideReactions: { type: graphql_1.GraphQLBoolean },
        hideShare: { type: graphql_1.GraphQLBoolean },
        commentsCount: { type: graphql_1.GraphQLInt },
        sharesCount: { type: graphql_1.GraphQLInt },
        createdAt: { type: graphql_1.GraphQLString },
        updatedAt: { type: graphql_1.GraphQLString }
    }
});

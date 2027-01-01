"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schema = void 0;
const graphql_1 = require("graphql");
const auth_gql_1 = require("../auth/gql/auth.gql");
const post_gql_1 = require("../post/gql/post.gql");
const query = new graphql_1.GraphQLObjectType({
    name: "Query",
    description: "Root Query",
    fields: {
        ...auth_gql_1.authgql.regesterQuery(),
        ...post_gql_1.postgql.registerQuery()
    },
});
const mutation = new graphql_1.GraphQLObjectType({
    name: "mutation",
    description: "Root Mutation",
    fields: {
        ...auth_gql_1.authgql.regesterMutation(),
        ...post_gql_1.postgql.registerMutation()
    },
});
exports.schema = new graphql_1.GraphQLSchema({ query, mutation });

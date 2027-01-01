"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postgql = exports.Postgql = void 0;
const graphql_1 = require("graphql");
const post_type_gql_1 = require("./post.type.gql");
const post_resolver_1 = require("./post.resolver");
const post_args_gql_1 = require("./post.args.gql");
class Postgql {
    constructor() {
    }
    registerQuery() {
        return {
            getOnePost: {
                type: post_type_gql_1.getOnePosttype,
                args: {
                    postId: { type: graphql_1.GraphQLString }
                },
                resolve: post_resolver_1.postresolver.getOnePost,
            },
        };
    }
    registerMutation() {
        return {
            createPost: {
                type: graphql_1.GraphQLString,
                args: post_args_gql_1.createPostArgs,
                resolve: post_resolver_1.postresolver.createPost,
            }
        };
    }
}
exports.Postgql = Postgql;
exports.postgql = new Postgql();

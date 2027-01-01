"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.comonnsava = exports.bonjour_type = exports.welcome_type = exports.say_hi_type = void 0;
const graphql_1 = require("graphql");
exports.say_hi_type = new graphql_1.GraphQLObjectType({
    name: "say_hi_type",
    fields: {
        name: {
            type: graphql_1.GraphQLString,
        },
        age: {
            type: graphql_1.GraphQLInt,
        },
    },
});
exports.welcome_type = new graphql_1.GraphQLObjectType({
    name: "welcome_type",
    fields: {
        name: {
            type: graphql_1.GraphQLString,
        },
        age: {
            type: graphql_1.GraphQLInt,
        },
    },
});
exports.bonjour_type = new graphql_1.GraphQLObjectType({
    name: "bonjour_type",
    fields: {
        name: {
            type: graphql_1.GraphQLString,
        },
        age: {
            type: graphql_1.GraphQLInt,
        },
    },
});
exports.comonnsava = new graphql_1.GraphQLObjectType({
    name: "comonnsava_type",
    fields: {
        name: {
            type: graphql_1.GraphQLString,
        },
        age: {
            type: graphql_1.GraphQLInt,
        },
    },
});

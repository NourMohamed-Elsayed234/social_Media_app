"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.comonnsava_args = exports.bonjour_args = exports.welcom_arges = exports.say_hi_arges = void 0;
const graphql_1 = require("graphql");
const user_enum_1 = require("../../../common/enums/user.enum");
exports.say_hi_arges = {
    name: { type: graphql_1.GraphQLString },
    age: { type: graphql_1.GraphQLInt },
    role: {
        type: new graphql_1.GraphQLEnumType({
            name: "role",
            values: {
                user: { value: user_enum_1.userEnum.User },
                admin: { value: user_enum_1.userEnum.admin },
            },
        }),
    },
};
exports.welcom_arges = {
    name: { type: graphql_1.GraphQLString },
    age: { type: graphql_1.GraphQLInt },
    role: {
        type: new graphql_1.GraphQLEnumType({
            name: "welcom_role",
            values: {
                user: { value: user_enum_1.userEnum.User },
                admin: { value: user_enum_1.userEnum.admin },
            },
        }),
    },
};
exports.bonjour_args = {
    name: { type: graphql_1.GraphQLString },
    age: { type: graphql_1.GraphQLInt },
    role: {
        type: new graphql_1.GraphQLEnumType({
            name: "bonjour_role",
            values: {
                user: { value: user_enum_1.userEnum.User },
                admin: { value: user_enum_1.userEnum.admin },
            },
        }),
    },
};
exports.comonnsava_args = {
    name: { type: graphql_1.GraphQLString },
    age: { type: graphql_1.GraphQLInt },
    role: {
        type: new graphql_1.GraphQLEnumType({
            name: "comonnsava_role",
            values: {
                user: { value: user_enum_1.userEnum.User },
                admin: { value: user_enum_1.userEnum.admin },
            },
        }),
    },
};

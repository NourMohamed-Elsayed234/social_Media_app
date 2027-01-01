"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authgql = exports.AuthGql = void 0;
const auth_types_gql_1 = require("./auth.types.gql");
const auth_args_gql_1 = require("./auth.args.gql");
const auth_resolver_1 = require("./auth.resolver");
class AuthGql {
    constructor() { }
    regesterQuery() {
        return {
            sayhi: {
                type: auth_types_gql_1.say_hi_type,
                args: auth_args_gql_1.say_hi_arges,
                resolve: auth_resolver_1.authResolver.sayHi,
            },
            welcome: {
                type: auth_types_gql_1.welcome_type,
                args: auth_args_gql_1.welcom_arges,
                resolve: auth_resolver_1.authResolver.welcom,
            },
        };
    }
    regesterMutation() {
        return {
            bonjour: {
                type: auth_types_gql_1.bonjour_type,
                args: auth_args_gql_1.bonjour_args,
                resolve: auth_resolver_1.authResolver.bonjour,
            },
            comonnsava: {
                type: auth_types_gql_1.comonnsava,
                args: auth_args_gql_1.comonnsava_args,
                resolve: auth_resolver_1.authResolver.comonnsava,
            },
        };
    }
}
exports.AuthGql = AuthGql;
exports.authgql = new AuthGql();

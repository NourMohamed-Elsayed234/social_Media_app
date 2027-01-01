"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authResolver = exports.AuthResolver = void 0;
class AuthResolver {
    constructor() { }
    sayHi(parent, args) {
        {
            return {
                name: args.name,
                age: args.age,
            };
        }
    }
    welcom(parent, args) {
        {
            return {
                name: args.name,
                age: args.age,
                role: args.role,
            };
        }
    }
    bonjour(parent, args) {
        {
            return {
                name: args.name,
                age: args.age,
            };
        }
    }
    comonnsava(parent, args) {
        {
            return {
                name: args.name,
                age: args.age,
                role: args.role,
            };
        }
    }
}
exports.AuthResolver = AuthResolver;
exports.authResolver = new AuthResolver();

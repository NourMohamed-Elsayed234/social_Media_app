"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gqlvalidation = exports.validation = void 0;
const error_exeption_1 = require("../exeptions/error.exeption");
const graphql_1 = require("graphql");
const validation = (schema) => {
    return (req, res, next) => {
        let validationError = [];
        for (const key of Object.keys(schema)) {
            if (!schema[key]) {
                continue;
            }
            const value = schema[key].safeParse(req[key]);
            if (!value.success) {
                validationError.push({ key, issue: value.error.issues });
            }
        }
        if (validationError.length > 0) {
            throw new error_exeption_1.BadRequestException("validation error", validationError);
        }
        next();
    };
};
exports.validation = validation;
const Gqlvalidation = async (schema, args, ctx) => {
    const value = await schema.safeParse(args);
    if (!value.success) {
        throw new graphql_1.GraphQLError("validation Error", {
            extensions: {
                code: 400,
                cause: { issues: value.error.issues },
            },
        });
    }
    return value.data;
};
exports.Gqlvalidation = Gqlvalidation;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validation = void 0;
const error_exeption_1 = require("../exeptions/error.exeption");
const validation = (schema) => {
    return ((req, res, next) => {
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
    });
};
exports.validation = validation;

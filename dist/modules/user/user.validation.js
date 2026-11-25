"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.UserSchema = {
    body: zod_1.default.object({
        name: zod_1.default.string().min(2).max(50).optional(),
        bio: zod_1.default.string().max(200).optional(),
        avatar: zod_1.default.string().url().optional()
    }).strict()
};

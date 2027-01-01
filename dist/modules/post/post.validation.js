"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPost = exports.updatePostSchema = exports.postSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const post_enum_1 = require("../../common/enums/post.enum");
exports.postSchema = {
    body: zod_1.default.object({
        title: zod_1.default.string().min(2).max(50),
        content: zod_1.default.string().max(200).min(1),
        image: zod_1.default.string().url().optional(),
    }).strict()
};
exports.updatePostSchema = {
    body: zod_1.default.object({
        title: zod_1.default.string().min(1).optional(),
        content: zod_1.default.string().min(1).optional(),
    }).strict(),
};
exports.createPost = zod_1.default.object({
    title: zod_1.default.string().min(1),
    content: zod_1.default.string().min(1),
    status: zod_1.default.enum(post_enum_1.PostStatusEnum).optional(),
    privacy: zod_1.default.enum(post_enum_1.PostprivacyEnum).optional(),
    blockComment: zod_1.default.boolean().optional(),
    hideReactions: zod_1.default.boolean().optional(),
    hideShare: zod_1.default.boolean().optional(),
}).strict();

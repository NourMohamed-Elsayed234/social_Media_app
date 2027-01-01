"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postresolver = exports.PostResolver = void 0;
const post_service_1 = require("../post.service");
const validation_service_1 = require("../../../common/services/validation.service");
const post_validation_1 = require("../post.validation");
class PostResolver {
    constructor() { }
    async getOnePost(parent, args) {
        let { postId } = args;
        let data = await post_service_1.postService.getOnePost(postId);
        return data;
    }
    async createPost(parent, args, ctx) {
        let value = await (0, validation_service_1.Gqlvalidation)(post_validation_1.createPost, args, ctx);
        let { title, content, status, privacy, blockComment, hideReactions, hideShare } = args;
        let data = await post_service_1.postService.createPostGql({ title, content, userId: ctx.req.raw.userId, status, privacy, blockComment, hideReactions, hideShare });
        return data;
    }
}
exports.PostResolver = PostResolver;
exports.postresolver = new PostResolver();

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postService = exports.postApplication = void 0;
const dataBaseRepository_1 = require("../../database/Repository/dataBaseRepository");
const post_model_1 = require("../../database/model/post.model");
const error_exeption_1 = require("../../common/exeptions/error.exeption");
const mongoose_1 = require("mongoose");
const error_exeption_2 = require("../../common/exeptions/error.exeption");
class postApplication {
    postReposatory;
    constructor() {
        this.postReposatory = new dataBaseRepository_1.dataBaseRepository(post_model_1.PostModel);
    }
    async createPost(data, userId, file) {
        let { title, content } = data;
        const image = file ? file.path : undefined;
        let createPost = await this.postReposatory.create({ title, content, image: image, userId: new mongoose_1.Types.ObjectId(userId) });
        return createPost;
    }
    async getAllPosts(userId) {
        return await this.postReposatory.findAll({ filter: { userId: new mongoose_1.Types.ObjectId(userId) } });
    }
    async getpostById(id) {
        const post = await this.postReposatory.findOne({ filter: { _id: id } });
        if (!post) {
            throw new error_exeption_2.NotFoundException("post not found");
        }
        return post;
    }
    async updatePost(id, userId, data, file) {
        const { title, content } = data;
        const post = await this.postReposatory.findOne({ filter: { _id: new mongoose_1.Types.ObjectId(id) } });
        if (!post) {
            throw new error_exeption_2.NotFoundException("post not found");
        }
        if (post.userId.toString() !== userId) {
            throw new error_exeption_2.ForbiddenException("you are not the owner of this post");
        }
        const updateData = {};
        if (title)
            updateData.title = title;
        if (content)
            updateData.content = content;
        if (file)
            updateData.image = file.path;
        const updatedPost = await this.postReposatory.update({
            filter: { _id: id, isDeleted: { $ne: true } },
            update: updateData,
        });
        if (!updatedPost)
            throw new error_exeption_2.NotFoundException("post not found");
        return updatedPost;
    }
    async deletePost(id, userId) {
        const post = await this.postReposatory.findOne({ filter: { _id: new mongoose_1.Types.ObjectId(id) } });
        if (!post) {
            throw new error_exeption_2.NotFoundException("post not found");
        }
        if (post.userId.toString() !== userId) {
            throw new error_exeption_2.ForbiddenException("you are not the owner of this post");
        }
        const deletedPost = await this.postReposatory.update({
            filter: { _id: id },
            update: { isDeleted: true, deletedAt: new Date() },
        });
        if (!deletedPost) {
            throw new error_exeption_2.NotFoundException("somthing went wrong");
        }
        return deletedPost;
    }
    async getOnePost(postId) {
        let postData = await this.postReposatory.findById({ id: postId });
        if (!postData) {
            throw new error_exeption_1.BadRequestException("post not found");
        }
        return postData;
    }
    async createPostGql(data) {
        let createPost = await this.postReposatory.create(data);
        if (!createPost) {
            throw new error_exeption_1.BadRequestException("somthing went wrong");
        }
        return "post created succssfully";
    }
}
exports.postApplication = postApplication;
exports.postService = new postApplication();

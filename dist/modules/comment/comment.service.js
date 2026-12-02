"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentService = exports.commentApplication = void 0;
const dataBaseRepository_1 = require("../../database/Repository/dataBaseRepository");
const comment_model_1 = require("../../database/model/comment.model");
const mongoose_1 = require("mongoose");
const error_exeption_1 = require("../../common/exeptions/error.exeption");
const post_model_1 = require("../../database/model/post.model");
class commentApplication {
    commentReposatory;
    postReposatory;
    constructor() {
        this.commentReposatory = new dataBaseRepository_1.dataBaseRepository(comment_model_1.CommentModel);
        this.postReposatory = new dataBaseRepository_1.dataBaseRepository(post_model_1.PostModel);
    }
    async createComment(postId, userId, data) {
        let { content } = data;
        const post = await this.postReposatory.findOne({ filter: { _id: new mongoose_1.Types.ObjectId(postId) }, });
        if (!post) {
            throw new error_exeption_1.NotFoundException("post not found");
        }
        let creatComment = await this.commentReposatory.create({
            content: data.content,
            postId: new mongoose_1.Types.ObjectId(postId),
            userId: new mongoose_1.Types.ObjectId(userId),
        });
        return creatComment;
    }
    async getAllComments(postId) {
        const comments = await this.commentReposatory.findAll({ filter: { postId: new mongoose_1.Types.ObjectId(postId) } });
        if (!comments) {
            throw new error_exeption_1.NotFoundException("comments not found");
        }
        return comments;
    }
    async getCommentById(commentId) {
        const comment = await this.commentReposatory.findOne({ filter: { _id: commentId } });
        if (!comment) {
            throw new error_exeption_1.NotFoundException("comment not found");
        }
        return comment;
    }
    async updateComment(commentId, userId, data) {
        const comment = await this.commentReposatory.findOne({ filter: { _id: commentId } });
        if (!comment) {
            throw new error_exeption_1.NotFoundException("comment not found");
        }
        if (comment.userId.toString() !== userId) {
            throw new error_exeption_1.BadRequestException("you are not the owner of this comment");
        }
        const updateComment = await this.commentReposatory.update({ filter: { _id: commentId }, update: data });
        if (!updateComment) {
            throw new error_exeption_1.NotFoundException("somthing went wrong");
        }
        return updateComment;
    }
    async deleteComment(commentId, userId) {
        const comment = await this.commentReposatory.findOne({ filter: { _id: commentId } });
        if (!comment) {
            throw new error_exeption_1.NotFoundException("comment not found");
        }
        if (comment.userId.toString() !== userId) {
            throw new error_exeption_1.BadRequestException("you are not the owner of this comment");
        }
        const deletedComment = await this.commentReposatory.delete({ filter: { _id: commentId } });
        if (!deletedComment) {
            throw new error_exeption_1.NotFoundException("somthing went wrong");
        }
        return deletedComment;
    }
}
exports.commentApplication = commentApplication;
exports.commentService = new commentApplication();

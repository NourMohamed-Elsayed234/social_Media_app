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
        const updateComment = await this.commentReposatory.update({ filter: { _id: commentId, isDeleted: { $ne: true } }, update: data });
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
        const deletedComment = await this.commentReposatory.update({
            filter: { _id: commentId },
            update: { isDeleted: true, deletedAt: new Date() },
        });
        if (!deletedComment) {
            throw new error_exeption_1.NotFoundException("somthing went wrong");
        }
        const isReply = Boolean(comment.parentCommentId);
        if (isReply) {
            await this.commentReposatory.update({ filter: { _id: comment.parentCommentId }, update: { $inc: { repliesCount: -1 } } });
        }
        return { deletedComment, isReply };
    }
    async createReplay(parentCommentId, userId, data) {
        const parentComment = await this.commentReposatory.findOne({ filter: { _id: parentCommentId } });
        if (!parentComment) {
            throw new error_exeption_1.NotFoundException("parent comment not found");
        }
        const reply = await this.commentReposatory.create({
            content: data.content,
            postId: parentComment.postId,
            userId: new mongoose_1.Types.ObjectId(userId),
            parentCommentId: new mongoose_1.Types.ObjectId(parentCommentId)
        });
        await this.commentReposatory.update({ filter: { _id: parentCommentId }, update: { $inc: { repliesCount: 1 } } });
        return reply;
    }
    async getReplyComment(commentId) {
        return await this.commentReposatory.findAll({ filter: {
                parentCommentId: new mongoose_1.Types.ObjectId(commentId)
            } });
    }
}
exports.commentApplication = commentApplication;
exports.commentService = new commentApplication();

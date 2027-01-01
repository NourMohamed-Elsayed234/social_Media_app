"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const comment_service_1 = require("./comment.service");
const success_exeption_1 = require("../../common/exeptions/success.exeption");
const middleware_auth_1 = require("../../common/middleware/middleware.auth");
const router = (0, express_1.Router)();
router.post("/create-comment/:postId", middleware_auth_1.auth, async (req, res, next) => {
    let data = await comment_service_1.commentService.createComment(req.params.postId, req.userId, req.body);
    (0, success_exeption_1.successResponse)({ res, message: "comment created successfully", data });
});
router.get("/get-all-comments/:postId", middleware_auth_1.auth, async (req, res, next) => {
    let data = await comment_service_1.commentService.getAllComments(req.params.postId);
    (0, success_exeption_1.successResponse)({ res, message: "comments fetched successfully", data });
});
router.get("/get-comment-by-id/:commentId", middleware_auth_1.auth, async (req, res, next) => {
    let data = await comment_service_1.commentService.getCommentById(req.params.commentId);
    (0, success_exeption_1.successResponse)({ res, message: "comment fetched successfully", data });
});
router.patch("/update-comment/:commentId", middleware_auth_1.auth, async (req, res, next) => {
    let data = await comment_service_1.commentService.updateComment(req.params.commentId, req.userId, req.body);
    (0, success_exeption_1.successResponse)({ res, message: "comment updated successfully", data });
});
router.delete("/delete-comment/:commentId", middleware_auth_1.auth, async (req, res, next) => {
    let { deletedComment, isReply } = await comment_service_1.commentService.deleteComment(req.params.commentId, req.userId);
    const message = isReply ? "reply deleted successfully" : "comment deleted successfully";
    (0, success_exeption_1.successResponse)({ res, message: message, data: deletedComment });
});
router.post("/create-reply/:commentId", middleware_auth_1.auth, async (req, res, next) => {
    let data = await comment_service_1.commentService.createReplay(req.params.commentId, req.userId, req.body);
    (0, success_exeption_1.successResponse)({ res, message: "done", data });
});
router.get("/get-replyes-comment/:commentId", middleware_auth_1.auth, async (req, res, next) => {
    let data = await comment_service_1.commentService.getReplyComment(req.params.commentId);
    (0, success_exeption_1.successResponse)({ res, message: "done", data });
});
exports.default = router;

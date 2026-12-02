"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const success_exeption_1 = require("../../common/exeptions/success.exeption");
const post_service_1 = require("./post.service");
const multer_1 = require("../../common/utils/multer");
const multer_enum_1 = require("../../common/enums/multer.enum");
const validation_service_1 = require("../../common/services/validation.service");
const post_validation_1 = require("./post.validation");
const middleware_auth_1 = require("../../common/middleware/middleware.auth");
const post_validation_2 = require("./post.validation");
const router = (0, express_1.Router)();
router.post("/create-post", middleware_auth_1.auth, (0, multer_1.upload)({ storagekey: multer_enum_1.multerEnum.DiskStorage }).single("image"), (0, validation_service_1.validation)(post_validation_1.postSchema), async (req, res, next) => {
    let data = await post_service_1.postService.createPost(req.body, req.userId, req.file);
    (0, success_exeption_1.successResponse)({ res, message: "post created successfully", data });
});
router.get("/get-all-posts", middleware_auth_1.auth, async (req, res, next) => {
    let data = await post_service_1.postService.getAllPosts(req.userId);
    (0, success_exeption_1.successResponse)({ res, message: "posts fetched successfully", data });
});
router.get("/get-post-by-id/:id", middleware_auth_1.auth, async (req, res, next) => {
    let data = await post_service_1.postService.getpostById(req.params.id);
    (0, success_exeption_1.successResponse)({ res, message: "post fetched successfully", data });
});
router.patch("/update-post/:id", middleware_auth_1.auth, (0, multer_1.upload)({ storagekey: multer_enum_1.multerEnum.DiskStorage }).single("image"), (0, validation_service_1.validation)(post_validation_2.updatePostSchema), async (req, res, next) => {
    let data = await post_service_1.postService.updatePost(req.params.id, req.userId, req.body, req.file);
    (0, success_exeption_1.successResponse)({ res, message: "post updated successfully", data });
});
router.delete("/delete-post/:id", middleware_auth_1.auth, async (req, res, next) => {
    let data = await post_service_1.postService.deletePost(req.params.id, req.userId);
    (0, success_exeption_1.successResponse)({ res, message: "post deleted successfully", data });
});
exports.default = router;
